// index.test.js
import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// ✅ Uji input valid
test('Menjumlahkan dua bilangan positif', () => {
    assert.strictEqual(sum(2, 3), 5);
});

test('Menjumlahkan dua bilangan nol', () => {
    assert.strictEqual(sum(0, 0), 0);
});

test('Menjumlahkan nol dan bilangan positif', () => {
    assert.strictEqual(sum(0, 5), 5);
    assert.strictEqual(sum(7, 0), 7);
});

// ❌ Uji input bukan number
test('Input bukan number: string', () => {
    assert.strictEqual(sum('2', 3), 0);
    assert.strictEqual(sum(2, '3'), 0);
    assert.strictEqual(sum('2', '3'), 0);
});

test('Input bukan number: boolean', () => {
    assert.strictEqual(sum(true, 1), 0);
    assert.strictEqual(sum(1, false), 0);
});

test('Input bukan number: null dan undefined', () => {
    assert.strictEqual(sum(null, 1), 0);
    assert.strictEqual(sum(1, undefined), 0);
});

// ❌ Uji input negatif
test('Input negatif: salah satu negatif', () => {
    assert.strictEqual(sum(-1, 5), 0);
    assert.strictEqual(sum(5, -1), 0);
});

test('Input negatif: keduanya negatif', () => {
    assert.strictEqual(sum(-3, -4), 0);
});

// ❌ Uji input campuran tipe data
test('Input campuran: objek dan array', () => {
    assert.strictEqual(sum({}, 2), 0);
    assert.strictEqual(sum(2, []), 0);
});

// ❌ Uji input tidak diberikan
test('Input tidak diberikan', () => {
    assert.strictEqual(sum(), 0);
});