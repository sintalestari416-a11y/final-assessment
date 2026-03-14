import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('Fungsi sum harus menjumlahkan dua angka dengan benar', () => {
  // Pengujian angka positif
  assert.strictEqual(sum(1, 2), 3);

  // Pengujian angka negatif
  assert.strictEqual(sum(-1, -5), -6);

  // Pengujian angka nol
  assert.strictEqual(sum(0, 0), 0);
  
  // Pengujian angka desimal (float)
  assert.strictEqual(sum(1.5, 2.5), 4);
});

test('Fungsi sum harus menangani input string (concatenation)', () => {
  assert.strictEqual(sum('1', '2'), '12');
});