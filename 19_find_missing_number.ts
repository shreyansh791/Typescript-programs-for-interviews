let numbers = [1, 2, 3, 5];

let expectedSum = 0;
let actualSum = 0;

for (let i = 1; i <= 5; i++) {
  expectedSum = expectedSum + i;
}

for (let i = 0; i < numbers.length; i++) {
  actualSum = actualSum + numbers[i];
}

console.log(expectedSum - actualSum);
