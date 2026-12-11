let firstArray = [1, 2, 3];
let secondArray = [3, 4, 5];
let mergedArray: number[] = [];
let duplicates: number[] = [];
let count = 0;
for (let element of firstArray) {
  if (!duplicates.includes(element)) {
    mergedArray[count++] = element;
    duplicates.push(element);
  }
}
for (let element of secondArray) {
  if (!duplicates.includes(element)) {
    mergedArray[count++] = element;
    duplicates.push(element);
  }
}
console.log(mergedArray);
