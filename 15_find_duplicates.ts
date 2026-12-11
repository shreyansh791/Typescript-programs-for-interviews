let arr = [11, 22, 33, 44, 44, 33, 22];
let duplicates: number[] = [];
for (let element of arr) {
  if (
    arr.indexOf(element) !== arr.lastIndexOf(element) &&
    !duplicates.includes(element)
  ) {
    duplicates.push(element);
  }
}
console.log(duplicates);

console.log(
  "****************************************** way 2 *********************************************",
);

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
      duplicates.push(arr[i]);
      break;
    }
  }
}
console.log(duplicates);
