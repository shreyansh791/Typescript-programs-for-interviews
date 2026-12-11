let arr = [11, 22, 22, 33, 33, 33, 44, 55, 66, 66, 66];

let largest = arr[0];
let secondLargest = arr[0];

for (let temp of arr) {
  if (temp > largest) {
    secondLargest = largest;
    largest = temp;
  } else if (temp < largest && temp > secondLargest) {
    secondLargest = temp;
  }
}
console.log("largest element ", largest);
console.log("second largest element ", secondLargest);

// #way 2
const elements = [...new Set(arr)];
console.log("second largest ", elements[elements.length - 2]);
