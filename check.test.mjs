import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { inspect } from './check.mjs';

const check = text => inspect(Buffer.from(text));
const run = (...args) => spawnSync(process.execPath, ['check.mjs', ...args],
  {encoding:'utf8', cwd:new URL('.', import.meta.url)});

test('NFC Vietnamese, leading BOM and emoji joiner', () =>
  assert.deepEqual(check('\ufeffĐà Nẵng · tiếng Việt 👩‍💻'), []));
test('first differing code point, after emoji and CRLF', () =>
  assert.deepEqual(check('ok\r\n🚲 ' + 'ế'.normalize('NFD')),
    [{line:2, column:3, code:'NON_NFC'}]));
test('NFD on multiple lines', () =>
  assert.deepEqual(check('Huế\rHà Nội'.normalize('NFD')).map(i => i.line), [1,2]));
test('one normalization finding per line', () =>
  assert.equal(check('Hồ Chí Minh'.normalize('NFD')).length, 1));
test('file-level UTF-8 failure', () =>
  assert.deepEqual(inspect(Uint8Array.of(0xc3, 0x28)), [{code:'INVALID_UTF8'}]));
test('explicit replacement character is different from invalid bytes', () =>
  assert.equal(check('\ufffd')[0].code, 'REPLACEMENT_CHARACTER'));
test('review invisible characters in sequence', () =>
  assert.deepEqual(check('a\u200b\ufeff\u00ad\0').map(i => i.code),
    ['ZERO_WIDTH_SPACE','INTERIOR_BOM','SOFT_HYPHEN','NUL']));
test('a second BOM is visible to the check', () =>
  assert.equal(check('\ufeff\ufeff')[0].column, 1));
test('clean file succeeds', () => assert.equal(run('README.md').status, 0));
test('JSON identifies the sample without printing its contents', () => {
  const result = run('--json','example.txt');
  assert.equal(result.status, 1);
  assert.equal(JSON.parse(result.stdout)[0].findings[0].code, 'NON_NFC');
  assert.ok(!result.stdout.includes('Huế'));
});
test('read errors take priority over findings in either order', () => {
  for (const files of [['example.txt','missing.txt'],['missing.txt','example.txt']]) {
    const result = run('--json',...files);
    assert.equal(result.status, 2);
    assert.equal(JSON.parse(result.stdout).length, 2);
  }
});
test('invalid arguments return usage error', () => {
  assert.equal(run().status, 2);
  assert.equal(run('--bad').status, 2);
});
