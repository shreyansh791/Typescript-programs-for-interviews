let arr = [10, 20, 30, 40, 50];

let maximum = arr[0];
let minimum = arr[0];

for (let temp of arr) {
  if (temp > maximum) {
    maximum = temp;
  }
  if (temp < minimum) {
    minimum = temp;
  }
}
console.log(maximum, minimum);
