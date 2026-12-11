let arr = [1, 2, 3, 4];
let newArray: number[] = [];

for (let i = arr.length - 1; i >= 0; i--) {
  newArray.push(arr[i]);
}
console.log(newArray);
