const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculate } = require('./index');

test('avalia operações, precedência, parênteses e sinais', () => {
  for (const [input, expected] of [
    ['2+2', 4], ['2+3*4', 14], ['(2+3)*4', 20],
    ['12/3-2', 2], ['-3 + +1', -2], ['1.5*2', 3],
  ]) assert.equal(calculate(input), expected, input);
});

test('rejeita expressões inválidas e código arbitrário', () => {
  for (const input of [
    '', 'process.exit()', '2**3', '(2+3', '2+3)',
    '2..3', '1/0', '1+', '()', 3, '1'.repeat(201),
  ]) assert.equal(calculate(input), null, String(input));
});
