/* 逐字比对测试：node tools/outdiff.test.js
 * 重点：差异定位要说人话、半角全角要点名、空白字符要看得见、
 * 长输出不能把页面卡死、完全一致时不能瞎报差异。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../outdiff.js');

/* 把 analyze 的结果压成便于断言的形状 */
const notesOf = (a, b) => D.analyze(a, b).notes;
const join = (a, b) => notesOf(a, b).join(' | ');

test('完全一致时不报任何差异', () => {
  const r = D.analyze('你好，Python！', '你好，Python！');
  assert.equal(r.identical, true);
  assert.deepEqual(r.notes, []);
  assert.deepEqual(r.rows, []);
});

test('半角逗号 → 全角逗号：点名半角/全角，并给出位置', () => {
  const s = join('你好,Python!', '你好，Python！');
  assert.match(s, /第 1 行第 3 个字/);
  assert.match(s, /半角「,」/);
  assert.match(s, /全角「，」/);
  assert.match(s, /半角「!」/);
  assert.match(s, /全角「！」/);
});

test('全角 → 半角：方向反过来也要说对', () => {
  const s = join('你好，Python', '你好,Python');
  assert.match(s, /你用了全角「，」，题目要半角「,」/);
});

test('普通错字：直接摆出你写的和题目要的', () => {
  const s = join('hello wrld', 'hello world');
  assert.match(s, /少了「o」/);
});

test('多写的内容要指出来', () => {
  const s = join('hello world!!', 'hello world');
  assert.match(s, /多了「!!」/);
});

test('没有任何输出时，说清楚题目要什么', () => {
  const s = join('', '你好，Python！');
  assert.match(s, /没有任何输出/);
  assert.match(s, /你好，Python！/);
});

test('多行：定位到具体行号', () => {
  const s = join('1\n2\n3', '1\nX\n3');
  assert.match(s, /第 2 行/);
  assert.match(s, /「2」/);
  assert.match(s, /「X」/);
});

test('多输出一整行', () => {
  const r = D.analyze('a\nb\nc', 'a\nc');
  assert.match(join('a\nb\nc', 'a\nc'), /第 2 行是多出来的/);
  assert.ok(r.rows.some(x => x.kind === 'onlyActual'));
});

test('少输出一整行', () => {
  const r = D.analyze('a\nc', 'a\nb\nc');
  assert.match(join('a\nc', 'a\nb\nc'), /少了第 2 行/);
  assert.ok(r.rows.some(x => x.kind === 'onlyExpected'));
});

test('行首空格差异：看不见也要说出来', () => {
  const s = join('  hi', 'hi');
  assert.match(s, /空白字符/);
  assert.match(s, /看不见/);
});

test('全角空格 vs 半角空格：按半角全角点名', () => {
  const s = join('a\u3000b', 'a b');
  assert.match(s, /全角|半角/);
});

test('visible() 把空格 tab 变成看得见的记号', () => {
  assert.equal(D.visible('a b\tc'), 'a·b→c');
  assert.equal(D.visible('a\u3000b'), 'a·b');
});

test('两侧列的片段类型正确：左列不含 ins，右列不含 del', () => {
  const r = D.analyze('你好,Python', '你好，Python');
  for (const row of r.rows) {
    if (row.a) assert.ok(row.a.every(s => s.t !== 'ins'), '左列混进了 ins');
    if (row.b) assert.ok(row.b.every(s => s.t !== 'del'), '右列混进了 del');
  }
});

test('拼回去必须等于原文（不能丢字）', () => {
  const cases = [
    ['你好,Python!', '你好，Python！'],
    ['a\nb\nc', 'a\nX\nc'],
    ['', 'abc'],
    ['abc', ''],
    ['1\n2', '1\n2\n3'],
  ];
  for (const [a, b] of cases) {
    const r = D.analyze(a, b);
    /* 缺行的一侧是 null（对齐用的空位），不能算进换行，否则会多出一个 phantom 换行 */
    const left = r.rows.filter(x => x.a).map(x => x.a.map(s => s.v).join('')).join('\n');
    const right = r.rows.filter(x => x.b).map(x => x.b.map(s => s.v).join('')).join('\n');
    assert.equal(left, a, `左列拼回不等于原文: ${JSON.stringify(a)}`);
    assert.equal(right, b, `右列拼回不等于原文: ${JSON.stringify(b)}`);
  }
});

test('说明条数有上限，超出给汇总', () => {
  const a = 'aaaaaaaaaaaaaaaaaaaa';
  const b = 'b'.repeat(20);
  const r = D.analyze(a, b);
  assert.ok(r.notes.length <= 5, '说明太多会刷屏: ' + r.notes.length);
});

test('超长输出降级为按行比，且仍然给结论', () => {
  const a = 'x\n'.repeat(500) + 'end';
  const b = 'y\n'.repeat(500) + 'end';
  const t0 = Date.now();
  const r = D.analyze(a, b);
  const ms = Date.now() - t0;
  assert.equal(r.truncated, true);
  assert.ok(r.notes.length > 0);
  assert.ok(ms < 3000, `长输出耗时过久: ${ms}ms`);
});

test('长单行降级，不做逐字 LCS', () => {
  const a = 'a'.repeat(500) + 'Z';
  const b = 'a'.repeat(500) + 'Y';
  const r = D.analyze(a, b);
  const row = r.rows.find(x => x.kind === 'changed');
  assert.ok(row, '应当有一行 changed');
  assert.ok(row.segs.length <= 2, '超长行应整行标记，不逐字拆');
});

test('emoji / 代理对不被拆成半个字', () => {
  const r = D.analyze('a😀b', 'a😁b');
  const row = r.rows.find(x => x.kind === 'changed');
  const del = row.segs.filter(s => s.t === 'del').map(s => s.v).join('');
  const ins = row.segs.filter(s => s.t === 'ins').map(s => s.v).join('');
  assert.equal(del, '😀');
  assert.equal(ins, '😁');
});

test('null / undefined 不炸', () => {
  assert.equal(D.analyze(null, null).identical, true);
  assert.equal(D.analyze(undefined, 'x').identical, false);
});
