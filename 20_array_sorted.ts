let numbers = [10, 12, 3, 4, 5, 6, 7, 8, 9];
let isSorted = true;

for (let i = 0; i < numbers.length - 1; i++) {
  if (numbers[i] > numbers[i + 1]) {
    isSorted = false;
    break;
  }
}
console.log("is array sorted ?", isSorted);
