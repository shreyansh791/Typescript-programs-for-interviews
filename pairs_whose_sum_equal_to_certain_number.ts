let num: number[] = [1, 8, 2, 7, 4, 3, 5];
let requiredSum = 9;
let sortedArray = num.sort();
let start = 0;
let end = num.length - 1;
let pairs: number[][] = [];
let count = 0;
while (start < end) {
  if (num[start] + num[end] == requiredSum) {
    console.log(num[start], num[end]);
    pairs[count++] = [num[start], num[end]];
    start++;
    end--;
  } else if (num[start] + num[end] < requiredSum) {
    end--;
  } else {
    start++;
  }
}
console.log(pairs);
