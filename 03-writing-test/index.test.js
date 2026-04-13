import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('Menjumlahkan dua bilangan positif', () => {
    assert.strictEqual(sum(2, 3), 5);
});

test('Menjumlahkan bilangan negatif dan positif', () => {
    assert.strictEqual(sum(-4, 7), 3);
});

test('Menjumlahkan dua bilangan negatif', () => {
    assert.strictEqual(sum(-5, -6), -11);
});

test('Menjumlahkan nol dan bilangan positif', () => {
    assert.strictEqual(sum(0, 9), 9);
});

test('Menjumlahkan nol dan nol', () => {
    assert.strictEqual(sum(0, 0), 0);
});