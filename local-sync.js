/* local-sync.js —— 通过本机助手（127.0.0.1）自动保存学习记录
 * ------------------------------------------------------------
 * 只有从 http://127.0.0.1:8765（或 localhost）打开时才启用；双击 index.html（file://）时完全不运行，
 * 仍然只用 localStorage + 手动导出导入。
 *
 * 做两件事：
 *   1) 每次学习记录变化（防抖 0.9s）把完整备份写成本机文件：学习记录/学习进度.json
 *      —— 和「导出」文件同格式，可以直接用「导入」恢复；
 *   2) 笔记保存时把本章内容写成：学习记录/笔记/chXX-章节名.md（清空笔记则删掉该文件）。
 *
 * 首次打开（当前浏览器没有记录）会先读本机记录恢复；已有记录则以当前浏览器为准并覆盖本机文件。
 * 加载顺序：backup.js 之后、app.js 之前——在 app.js 第一次 save() 前抓住「原来有没有记录」。
 */
(function () {
  "use strict";
  const host = location.hostname;
  const canSync = (location.protocol === "http:" || location.protocol === "https:") &&
    (host === "127.0.0.1" || host === "localhost");
  if (!canSync || !window.PythonBackup) return;

  const P = window.PythonBackup;
  const MAIN_KEY = P.MAIN_KEY;
  const SYNC_KEY = "wb-local-sync";
  const SERVICE_NAME = "python-learning-workbench";

  function readSyncTs() {
    try { return Number(JSON.parse(localStorage.getItem(SYNC_KEY) || "{}").savedAt) || 0; }
    catch { return 0; }
  }
  function writeSyncTs(ms) {
    try { localStorage.setItem(SYNC_KEY, JSON.stringify({ savedAt: ms })); } catch { /* 存不了就算了 */ }
  }

  /* 在 app.js 跑起来之前读到的旧记录（它可能马上会写一份全新的空记录） */
  let preLoad = null, hadLocal = false;
  try {
    hadLocal = localStorage.getItem(MAIN_KEY) !== null;
    preLoad = JSON.parse(localStorage.getItem(MAIN_KEY) || "null");
  } catch { hadLocal = false; preLoad = null; }
  const preLoadUpdated = (preLoad && Number(preLoad.updatedAt)) || 0;
  const preLoadTs = Math.max(preLoadUpdated, readSyncTs());

  const state = {
    online: false,
    hydrating: false,
    timer: 0,
    lastPushed: "",
    noteTimers: {},
  };

  function api(path, body) {
    const opts = body === undefined ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    };
    return fetch(path, opts).then(r => r.json().then(j => {
      if (!r.ok) throw new Error((j && j.error) || ("HTTP " + r.status));
      return j;
    }));
  }

  let lastErrorAt = 0;
  function pushNow() {
    if (!state.online || state.hydrating || !window.__wbStore) return;
    let backup, text;
    try {
      backup = P.createBackup(localStorage, window.__wbStore);
      text = JSON.stringify(backup);
    } catch { return; }
    if (text === state.lastPushed) return;
    state.lastPushed = text;
    api("/api/state", { backup }).then(j => {
      if (j && j.savedAt) writeSyncTs(j.savedAt);
    }).catch(() => {
      state.lastPushed = "";
      lastErrorAt = Date.now();
    });
  }
  function schedulePush(delay = 900) {
    if (!state.online) return;
    clearTimeout(state.timer);
    state.timer = setTimeout(pushNow, delay);
  }

  function pushNote(chapter, title, content) {
    if (!state.online || !chapter) return;
    clearTimeout(state.noteTimers[chapter]);
    state.noteTimers[chapter] = setTimeout(() => {
      delete state.noteTimers[chapter];
      api("/api/note", { chapter, title: title || "", content: String(content == null ? "" : content) })
        .catch(() => {});
    }, 300);
  }

  /* 所有模块（练习 / 复习 / 沙盒 / 项目）都直接写 localStorage：拦一层 setItem，
   * 只要写的是备份会收的那几个键，就把整份记录重新推给本机助手。 */
  const tracked = new Set(P.STORAGE_KEYS);
  const origSet = Storage.prototype.setItem;
  const origRemove = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (key, value) {
    origSet.call(this, key, value);
    if (this === localStorage && tracked.has(key) && !state.hydrating) schedulePush();
  };
  Storage.prototype.removeItem = function (key) {
    origRemove.call(this, key);
    if (this === localStorage && tracked.has(key) && !state.hydrating) schedulePush();
  };

  function restoreFromServer(remote) {
    state.hydrating = true;
    const parsed = P.parseBackup(JSON.stringify(remote.backup));
    P.restore(localStorage, parsed);
    writeSyncTs(Number(remote.savedAt) || Date.now());
    location.reload();
  }

  function init() {
    api("/ping").then(info => {
      if (!info || info.service !== SERVICE_NAME) return;
      state.online = true;
      const chip = document.getElementById("localSyncChip");
      if (chip) chip.hidden = false;
      return api("/api/state").then(remote => {
        if (remote && remote.exists && remote.backup) {
          const remoteTs = Number(remote.savedAt) || 0;
          /* 当前浏览器没有记录（新浏览器 / 新电脑）→ 直接采用本机记录。
           * 已有记录时，只有「旧记录带 updatedAt（说明是本功能之后的记录）且本机明显更新」才采用本机记录；
           * 升级前的老记录没有 updatedAt，以它为准并覆盖本机文件，避免旧浏览器被误覆盖。 */
          if (!hadLocal || (preLoadUpdated > 0 && remoteTs > preLoadTs + 3000)) {
            restoreFromServer(remote);
            return;
          }
        }
        /* 以当前浏览器为准：推一次完整记录，再把已有笔记都落成 .md */
        schedulePush(300);
        setTimeout(() => {
          const st = window.__wbStore;
          if (!st || !st.notes) return;
          for (const [id, text] of Object.entries(st.notes)) {
            if (!text || !text.trim()) continue;
            const ch = (window.CHAPTERS || []).find(c => c.id === id);
            pushNote(id, ch ? ch.title : "", text);
          }
        }, 1000);
      });
    }).catch(() => { /* 助手没开或不是本工作台：静默退回 localStorage */ });
  }

  window.__wbLocalSync = {
    isOn: () => state.online && !state.hydrating,
    pushNote,
    pushNow,
    lastErrorAt: () => lastErrorAt,
  };

  init();
})();
