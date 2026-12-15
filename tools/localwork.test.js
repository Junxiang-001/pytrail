/* 本机实操作业测试：有真实 Python（且带 matplotlib）时跑 tools/check-localwork.cjs。
 * 没有 Python 或缺 matplotlib 的环境自动跳过，不让纯 Node 贡献者卡住。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

function pythonCandidates() {
  const list = [];
  if (process.env.REAL_PY) list.push(process.env.REAL_PY);
  if (process.platform === 'win32') list.push('C:\\Python314\\python.exe', 'python', 'py');
  else list.push('python3', 'python');
  return list;
}

function findReadyPython() {
  for (const cmd of pythonCandidates()) {
    const r = spawnSync(cmd, ['-c', 'import sqlite3, re, pathlib, matplotlib'], { encoding: 'utf8', timeout: 20000 });
    if (r.status === 0) return cmd;
  }
  return null;
}

const ready = findReadyPython();
test('本机实操作业：真实 Python 跑通并核对输出与产物', { skip: ready ? false : '未找到带 matplotlib 的 Python（可设置 REAL_PY）' }, () => {
  const r = spawnSync(process.execPath, [path.join(__dirname, 'check-localwork.cjs')], {
    encoding: 'utf8',
    timeout: 180000,
    env: { ...process.env, REAL_PY: ready },
  });
  assert.equal(r.status, 0, `check-localwork 失败：\n${r.stdout || ''}\n${r.stderr || ''}`);
  assert.match(r.stdout, /全部通过：4 个本机作业/);
});
