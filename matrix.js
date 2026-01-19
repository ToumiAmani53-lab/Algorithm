// Matrix A (M × N)
const a = [
  [1, 2, 3],
  [4, 5, 6],
];

// Matrix B (N × O)
const b = [
  [7, 8],
  [9, 10],
  [11, 12],
];

const M = a.length;
const N = a[0].length;
const O = b[0].length;

// Result matrix C (M × O), initialised with 0
const c = Array.from({ length: M }, () => Array(O).fill(0));

console.log("Matrix A:");
console.log(a);

console.log("Matrix B:");
console.log(b);

console.log("Starting matrix multiplication...\n");

for (let i = 0; i < M; i++) {
  console.log(`Row i = ${i}`);
  for (let j = 0; j < O; j++) {
    console.log(`  Column j = ${j}`);
    for (let k = 0; k < N; k++) {
      const product = a[i][k] * b[k][j];
      console.log(
        `    a[${i}][${k}] * b[${k}][${j}] = ` +
          `${a[i][k]} * ${b[k][j]} = ${product}`
      );
      c[i][j] += product;
    }
    console.log(`  c[${i}][${j}] = ${c[i][j]}\n`);
  }
}

console.log("Final result matrix C:");
console.log(c);