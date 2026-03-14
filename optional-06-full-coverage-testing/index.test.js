// index.test.js
import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Pengujian Fungsi sum - Full Coverage', async (t) => {

  await t.test('harus mengembalikan hasil penjumlahan yang benar untuk input angka positif', () => {
    assert.strictEqual(sum(2, 3), 5);
    assert.strictEqual(sum(10, 20), 30);
  });

  await t.test('harus mengembalikan 0 jika salah satu atau kedua input bukan tipe data number', () => {
    assert.strictEqual(sum('2', 3), 0);    // a adalah string
    assert.strictEqual(sum(2, '3'), 0);    // b adalah string
    assert.strictEqual(sum(null, 5), 0);   // a adalah null
    assert.strictEqual(sum(undefined, 5), 0); // a adalah undefined
    assert.strictEqual(sum({}, []), 0);    // objek dan array
  });

  await t.test('harus mengembalikan 0 jika salah satu atau kedua input adalah angka negatif', () => {
    assert.strictEqual(sum(-1, 5), 0);     // a negatif
    assert.strictEqual(sum(5, -1), 0);     // b negatif
    assert.strictEqual(sum(-5, -5), 0);    // keduanya negatif
  });

  await t.test('harus menangani nilai nol (0) dengan benar', () => {
    assert.strictEqual(sum(0, 0), 0);
    assert.strictEqual(sum(0, 5), 5);
  });

});