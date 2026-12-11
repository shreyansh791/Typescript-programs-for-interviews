// let a = 0;
// let b = 1;

// for (let i = 1; i <= 10; i++) {
//   let sum = a + b;
//   console.log(sum);
//   a = b;
//   b = sum;
// }

console.log(
  "-------------------------fibonacci using recursion-----------------------------",
);

function fibo(n: number): number {
  if (n <= 1) {
    return n;
  }
  return fibo(n - 1) + fibo(n - 2);
}

for (let i = 0; i < 10; i++) {
  console.log(fibo(i));
}
