"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const Backup = require("./backup.js");

class MemoryStorage {
  constructor(entries = {}) { this.data = new Map(Object.entries(entries)); this.failOn = null; }
  getItem(key) { return this.data.has(key) ? this.data.get(key) : null; }
  setItem(key, value) {
    if (this.failOn === key) throw new Error("quota");
    this.data.set(key, String(value));
  }
  removeItem(key) { this.data.delete(key); }
}
function completeStores() {
  return {
    "wb-sandbox-current": "print(input())",
    "wb-sandbox-inputs": "第一行\n第二行",
    "wb-sandbox-drafts": [{ name: "练习", code: "print(123)", savedAt: 12 }],
    "wb-project-progress": { "fin-recon": { step: 1, done: [0], rewarded: [0], notes: {} } },
    "pystudy.v1": { notes: { ch01: "笔记" }, done: { ch01: true }, days: ["2026-11-07"], xp: 30 },
    "pystudy.exercises.v2": { hello: { code: "print('你好')", passed: true, attempts: 1 } },
    "pystudy.selfcheck.v1": { hello: { answer: "yes", at: 1 } },
    "pystudy.review.v1": { states: { c01a: { due: "2026-11-08", interval: 1 } } },
    "pystudy.method.v1": { goal: { deliverable: "脚本" }, manual: {}, manualDate: "" }
  };
}

test("完整备份包含沙盒代码、模拟输入、草稿、项目进度和原有五类数据，可往返恢复", () => {
  const stores = completeStores();
  const source = new MemoryStorage(Object.fromEntries(Object.entries(stores).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)])));
  source.setItem("darkMode", "true");
  const backup = Backup.createBackup(source, stores[Backup.MAIN_KEY]);
  assert.deepEqual(Object.keys(backup.stores).sort(), [...Backup.STORAGE_KEYS].sort());
  const parsed = Backup.parseBackup(JSON.stringify(backup));
  const target = new MemoryStorage();
  Backup.restore(target, parsed);
  assert.deepEqual(backup.stores, stores);
  for (const [key, value] of source.data) assert.equal(target.getItem(key), value, key);
  assert.equal(target.getItem("darkMode"), "true");
});

test("兼容旧版仅含主进度的备份", () => {
  const legacy = { notes: { ch01: "旧笔记" }, path: { s0i0: true }, xp: 5 };
  const parsed = Backup.parseBackup(JSON.stringify(legacy));
  assert.equal(parsed.legacy, true);
  assert.deepEqual(parsed.stores[Backup.MAIN_KEY], legacy);
  assert.deepEqual(parsed.stores["pystudy.review.v1"], {});
});

test("导入 v2 保留本机沙盒与项目，只有主进度的老文件也保留练习和主题", () => {
  const target = new MemoryStorage({
    "wb-sandbox-current": "本机代码", "wb-sandbox-inputs": "123", "wb-sandbox-drafts": "[]",
    "wb-project-progress": '{"fin-recon":{"done":[1],"step":1}}'
  });
  const local = new Map(target.data);
  const stores = Object.fromEntries(Object.entries(completeStores()).filter(([key]) => !key.startsWith("wb-")));
  const v2 = JSON.stringify({ app: "python-study-workbench", version: 2, stores, preferences: { darkMode: true } });
  Backup.restore(target, Backup.parseBackup(v2));
  for (const [key, value] of local) assert.equal(target.getItem(key), value);
  const review = target.getItem("pystudy.review.v1");
  assert.deepEqual(JSON.parse(review), stores["pystudy.review.v1"]);
  Backup.restore(target, Backup.parseBackup(JSON.stringify({ notes: { ch02: "以前的笔记" } })));
  assert.equal(target.getItem("pystudy.review.v1"), review);
  assert.equal(target.getItem("darkMode"), "true");
  assert.equal(JSON.parse(target.getItem(Backup.MAIN_KEY)).notes.ch02, "以前的笔记");
  for (const [key, value] of local) assert.equal(target.getItem(key), value);
});

test("v3 先检查新增数据，拒绝损坏的草稿、项目步骤和课堂记录", () => {
  for (const damage of [
    s => { delete s["wb-project-progress"]; },
    s => { s["wb-sandbox-current"] = [1]; },
    s => { s["wb-sandbox-inputs"] = true; },
    s => { s["wb-sandbox-drafts"] = [{ name: "草稿", code: 1 }]; },
    s => { s["wb-project-progress"]["fin-recon"].done = "已学完"; },
    s => { s["wb-project-progress"]["fin-recon"].rewarded = [-1]; },
    s => { s[Backup.MAIN_KEY].lessonStep = "章节"; },
    s => { s[Backup.MAIN_KEY].lessonTryCode = { ch01: { 0: false } }; }
  ]) {
    const stores = completeStores();
    damage(stores);
    const text = JSON.stringify({ app: "python-study-workbench", version: 3, stores });
    assert.throws(() => Backup.parseBackup(text), damage.toString());
  }
});

test("主题写入失败时，已恢复的草稿、项目、笔记和练习全部回滚", () => {
  const target = new MemoryStorage({ "wb-sandbox-current": "保留我", "darkMode": "false" });
  const before = new Map(target.data);
  target.failOn = "darkMode";
  assert.throws(() => Backup.restore(target, { stores: completeStores(), darkMode: true }), /quota/);
  assert.deepEqual(target.data, before);
});

test("导入和导出都按 UTF-8 字节检查，中文草稿超过 5 MB 仍可往返", () => {
  const storage = new MemoryStorage({ "wb-sandbox-current": "学".repeat(1800000) });
  const backup = Backup.createBackup(storage, {});
  const text = JSON.stringify(backup);
  assert.ok(Buffer.byteLength(text) > 5 * 1024 * 1024);
  assert.equal(Backup.parseBackup(text).stores["wb-sandbox-current"], storage.getItem("wb-sandbox-current"));
  assert.ok(Buffer.byteLength(text) <= Backup.MAX_BYTES);
  const large = "学".repeat(Math.ceil(Backup.MAX_BYTES / 3));
  assert.throws(() => Backup.parseBackup(JSON.stringify({ notes: { ch01: large } })), /过大/);
});

test("拒绝伪装或类型损坏的备份", () => {
  const badValues = [
    "{}",
    JSON.stringify({ notes: [], path: {} }),
    JSON.stringify({ notes: {}, days: {} }),
    JSON.stringify({ notes: {}, xp: -1 }),
    JSON.stringify({ app: "python-study-workbench", version: 99, stores: {} })
  ];
  for (const text of badValues) assert.throws(() => Backup.parseBackup(text));
  const unsafe = completeStores();
  Object.defineProperty(unsafe["pystudy.v1"], "__proto__", { value: { polluted: true }, enumerable: true });
  assert.throws(() => Backup.parseBackup(JSON.stringify({ app: "python-study-workbench", version: 2, stores: unsafe })));
  assert.equal({}.polluted, undefined);
});

test("新版备份缺少任何独立数据存储都会被拒绝", () => {
  const stores = completeStores();
  delete stores["pystudy.exercises.v2"];
  const text = JSON.stringify({ app: "python-study-workbench", version: 2, stores });
  assert.throws(() => Backup.parseBackup(text), /缺少/);
});

test("写入失败时回滚所有键，不留下半份导入", () => {
  const target = new MemoryStorage();
  for (const key of Backup.STORAGE_KEYS) target.setItem(key, JSON.stringify({ old: key }));
  target.setItem("darkMode", "false");
  const before = new Map(target.data);
  target.failOn = "pystudy.review.v1";
  assert.throws(() => Backup.restore(target, { stores: completeStores(), darkMode: true }), /quota/);
  assert.deepEqual(target.data, before);
});
