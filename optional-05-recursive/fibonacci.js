function fibonacci(n) {
  // Base case: jika n adalah 0, kembalikan array [0]
  if (n === 0) {
    return [0];
  }
  // Base case: jika n adalah 1, kembalikan array [0, 1]
  if (n === 1) {
    return [0, 1];
  }

  const sequence = fibonacci(n - 1);
  const nextValue = sequence[sequence.length - 1] + sequence[sequence.length - 2];
  
  sequence.push(nextValue);
  
  return sequence;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;