let arr = [11, 22, 33, 44, 44, 33, 22];
let uniqueNumbers: number[] = [];

for (let element of arr) {
  if (!uniqueNumbers.includes(element)) {
    uniqueNumbers.push(element);
  }
}
console.log("unique Numbers ", uniqueNumbers);
