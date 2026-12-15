/* backup.js —— 版本化完整备份、严格校验与失败回滚（浏览器 / Node 可用） */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.PythonBackup = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VERSION = 3;
  // 同一份中文笔记转成 UTF-8 后，文件字节数可能明显多于字符数。
  const MAX_BYTES = 16 * 1024 * 1024;
  const MAIN_KEY = "pystudy.v1";
  const V2_KEYS = Object.freeze([
    MAIN_KEY,
    "pystudy.exercises.v2",
    "pystudy.selfcheck.v1",
    "pystudy.review.v1",
    "pystudy.method.v1"
  ]);
  // 沙盒代码和输入按原文保存，草稿是 JSON 数组，项目进度是 JSON 对象。
  const TEXT_KEYS = ["wb-sandbox-current", "wb-sandbox-inputs"];
  const DRAFTS = "wb-sandbox-drafts";
  const PROJECTS = "wb-project-progress";
  const STORAGE_KEYS = Object.freeze([...V2_KEYS, ...TEXT_KEYS, DRAFTS, PROJECTS]);
  const MAIN_OBJECTS = [
    "notes", "done", "doneDates", "noteDates", "noteRewards", "path", "pomo", "collapsed",
    "mpOpen", "mpSeen", "achievements", "dailyGoals", "lessonStepsLog",
    "lessonStep", "lessonDone", "lessonRun", "lessonTry", "lessonTryCode"
  ];
  const MAIN_BOOLEANS = ["welcomeSeen", "skipTips", "soundEnabled", "mapInit", "bigText"];
  const KNOWN_MAIN_KEYS = new Set([...MAIN_OBJECTS, ...MAIN_BOOLEANS,
    "days", "shownTips", "pomoCfg", "xp", "dailyGoals", "contract"]);

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }
  function fail(message) { throw new Error(message); }
  function assertRecord(value, name) {
    if (!isRecord(value)) fail(name + " 必须是对象");
  }
  function assertSafeJson(value) {
    const stack = [value];
    let visited = 0;
    while (stack.length) {
      const item = stack.pop();
      if (!item || typeof item !== "object") continue;
      if (++visited > 100000) fail("备份内容过大");
      for (const [key, child] of Object.entries(item)) {
        if (key === "__proto__" || key === "prototype" || key === "constructor") {
          fail("备份包含不安全的字段");
        }
        stack.push(child);
      }
    }
  }
  function assertStringMap(value, name) {
    if (value === undefined) return;
    assertRecord(value, name);
    for (const entry of Object.values(value)) {
      if (typeof entry !== "string") fail(name + " 的内容必须是字符串");
    }
  }
  function assertDateList(value, name) {
    if (value === undefined) return;
    if (!Array.isArray(value) || value.some(v => typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v))) {
      fail(name + " 必须是日期字符串数组");
    }
  }
  function validateMain(main) {
    assertRecord(main, "主进度");
    for (const key of MAIN_OBJECTS) {
      if (main[key] !== undefined) assertRecord(main[key], "主进度." + key);
    }
    for (const key of ["lessonRun", "lessonTry"]) {
      for (const row of Object.values(main[key] || {})) assertRecord(row, key);
    }
    for (const row of Object.values(main.lessonTryCode || {})) assertStringMap(row, "课堂代码");
    assertStringMap(main.notes, "主进度.notes");
    assertStringMap(main.doneDates, "主进度.doneDates");
    assertStringMap(main.noteDates, "主进度.noteDates");
    assertDateList(main.days, "主进度.days");
    if (main.shownTips !== undefined && (!Array.isArray(main.shownTips) || main.shownTips.some(v => typeof v !== "string"))) {
      fail("主进度.shownTips 必须是字符串数组");
    }
    for (const key of MAIN_BOOLEANS) {
      if (main[key] !== undefined && typeof main[key] !== "boolean") fail("主进度." + key + " 必须是布尔值");
    }
    if (main.xp !== undefined && (!Number.isSafeInteger(main.xp) || main.xp < 0)) fail("主进度.xp 必须是非负整数");
    if (main.pomoCfg !== undefined) {
      assertRecord(main.pomoCfg, "主进度.pomoCfg");
      for (const key of ["work", "brk"]) {
        if (main.pomoCfg[key] !== undefined && (!Number.isFinite(main.pomoCfg[key]) || main.pomoCfg[key] <= 0 || main.pomoCfg[key] > 180)) {
          fail("番茄钟时长无效");
        }
      }
    }
    if (main.pomo !== undefined) {
      for (const day of Object.values(main.pomo)) {
        assertRecord(day, "番茄钟记录");
        for (const key of ["count", "minutes"]) {
          if (day[key] !== undefined && (!Number.isFinite(day[key]) || day[key] < 0)) fail("番茄钟统计无效");
        }
      }
    }
    return main;
  }
  function validateWorkspace(stores) {
    for (const key of TEXT_KEYS) {
      if (stores[key] !== null && typeof stores[key] !== "string") fail(key + " 必须是文本");
    }
    const drafts = stores[DRAFTS];
    if (!Array.isArray(drafts) || drafts.length > 5) fail("沙盒草稿数量无效");
    for (const d of drafts) {
      if (!isRecord(d) || typeof d.name !== "string" || typeof d.code !== "string" ||
          (d.savedAt !== undefined && !Number.isFinite(d.savedAt))) fail("沙盒草稿格式无效");
    }
    const validStep = i => Number.isSafeInteger(i) && i >= 0;
    for (const state of Object.values(stores[PROJECTS])) {
      assertRecord(state, "项目进度");
      if (!validStep(state.step)) fail("项目步骤无效");
      for (const steps of [state.done, state.rewarded ?? []]) {
        if (!Array.isArray(steps) || !steps.every(validStep) || new Set(steps).size !== steps.length) {
          fail("项目完成或奖励记录无效");
        }
      }
    }
  }
  function validateStores(stores, version = VERSION) {
    assertRecord(stores, "stores");
    assertSafeJson(stores);
    if (version !== 2 && version !== VERSION) fail("不支持的备份版本");
    for (const key of version === 2 ? V2_KEYS : STORAGE_KEYS) {
      if (!Object.prototype.hasOwnProperty.call(stores, key)) fail("备份缺少 " + key);
      if (V2_KEYS.includes(key) || key === PROJECTS) assertRecord(stores[key], key);
    }
    if (version === VERSION) validateWorkspace(stores);
    validateMain(stores[MAIN_KEY]);
    const review = stores["pystudy.review.v1"];
    if (review.states !== undefined) {
      assertRecord(review.states, "复习.states");
      for (const state of Object.values(review.states)) assertRecord(state, "复习卡片记录");
    }
    const method = stores["pystudy.method.v1"];
    if (method.goal !== undefined) assertRecord(method.goal, "方法.goal");
    if (method.manual !== undefined) assertRecord(method.manual, "方法.manual");
    for (const state of Object.values(stores["pystudy.exercises.v2"])) assertRecord(state, "练习记录");
    for (const state of Object.values(stores["pystudy.selfcheck.v1"])) assertRecord(state, "自测记录");
    return stores;
  }
  function readStored(storage, key) {
    const raw = storage.getItem(key);
    if (TEXT_KEYS.includes(key)) return raw;
    if (raw === null) return key === DRAFTS ? [] : {};
    return JSON.parse(raw);
  }
  function createBackup(storage, mainStore) {
    const stores = {};
    for (const key of STORAGE_KEYS) stores[key] = key === MAIN_KEY ? mainStore : readStored(storage, key);
    validateStores(stores);
    const darkMode = storage.getItem("darkMode");
    return {
      app: "python-study-workbench",
      version: VERSION,
      exportedAt: new Date().toISOString(),
      stores: JSON.parse(JSON.stringify(stores)),
      preferences: { darkMode: darkMode === null ? null : darkMode === "true" }
    };
  }
  function parseBackup(text) {
    if (typeof text !== "string" || text.length > MAX_BYTES || new Blob([text]).size > MAX_BYTES) {
      fail("备份文件过大或无法读取");
    }
    let data;
    try { data = JSON.parse(text); } catch { fail("不是有效的 JSON 文件"); }
    assertSafeJson(data);
    if (isRecord(data) && data.app === "python-study-workbench") {
      validateStores(data.stores, data.version ?? 0);
      const darkMode = data.preferences?.darkMode ?? null;
      if (darkMode !== null && typeof darkMode !== "boolean") fail("主题设置无效");
      return { stores: data.stores, darkMode, version: data.version, legacy: false };
    }
    // 兼容旧版：文件本身就是 pystudy.v1 的内容。
    assertRecord(data, "备份");
    if (!Object.keys(data).some(key => KNOWN_MAIN_KEYS.has(key))) fail("不是本工作台的备份文件");
    validateMain(data);
    const stores = {};
    for (const key of V2_KEYS) stores[key] = key === MAIN_KEY ? data : {};
    return { stores, darkMode: null, version: 1, legacy: true };
  }
  function restore(storage, backup) {
    // 旧文件没有保存的内容保持原样，避免导入笔记时清空后来做的练习和草稿。
    const version = backup.legacy ? 2 : (backup.version ?? VERSION);
    validateStores(backup.stores, version);
    const storeKeys = backup.legacy ? [MAIN_KEY] : (version === 2 ? V2_KEYS : STORAGE_KEYS);
    const keys = backup.legacy ? storeKeys : [...storeKeys, "darkMode"];
    const snapshot = new Map(keys.map(key => [key, storage.getItem(key)]));
    const rollback = () => {
      for (const [key, value] of snapshot) {
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, value);
      }
    };
    try {
      // 主进度最后写入；任何存储异常都恢复所有旧值。
      for (const key of storeKeys.slice(1)) {
        const value = backup.stores[key];
        if (value === null) storage.removeItem(key);
        else storage.setItem(key, TEXT_KEYS.includes(key) ? value : JSON.stringify(value));
      }
      storage.setItem(MAIN_KEY, JSON.stringify(backup.stores[MAIN_KEY]));
      if (backup.legacy) return;
      if (backup.darkMode === null) storage.removeItem("darkMode");
      else storage.setItem("darkMode", String(backup.darkMode));
    } catch (error) {
      try { rollback(); } catch { /* 保留原始异常，由界面提示存储不可用 */ }
      throw error;
    }
  }
  return Object.freeze({ VERSION, MAX_BYTES, MAIN_KEY, STORAGE_KEYS, createBackup, parseBackup, restore, validateMain, validateStores });
});
