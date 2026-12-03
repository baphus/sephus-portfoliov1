// Run: node --import tsx --test src/lib/calculator.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calc, CALC_START, type CalcKey } from './calculator';

const press = (keys: CalcKey[]) => keys.reduce(calc, CALC_START);

test('chains operations left to right', () => {
  assert.equal(press(['1', '2', '+', '3', '×', '2', '=']).display, '30');
});
test('handles decimals without float noise', () => {
  assert.equal(press(['.', '1', '+', '.', '2', '=']).display, '0.3');
});
test('repeated operator replaces the pending one', () => {
  assert.equal(press(['9', '+', '−', '4', '=']).display, '5');
});
test('divide by zero shows Error until Clear', () => {
  const s = press(['5', '÷', '0', '=']);
  assert.equal(s.display, 'Error');
  assert.equal(calc(s, '7').display, 'Error');
  assert.equal(press(['5', '÷', '0', '=', 'C', '7']).display, '7');
});
test('memory keys', () => {
  assert.equal(press(['4', 'm+', '6', 'm+', 'C', 'mr']).display, '10');
  assert.equal(press(['4', 'm+', 'mc', 'mr']).display, '0');
});
test('caps entry length', () => {
  assert.equal(press(Array(15).fill('9') as CalcKey[]).display.length, 12);
});
