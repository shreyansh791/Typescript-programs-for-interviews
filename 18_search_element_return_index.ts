let arr = [10, 20, 30, 40, 50, 60];
let elementToBeSearched = 30;
for (let index in arr) {
  if (arr[index] === elementToBeSearched) {
    console.log(`${elementToBeSearched} is available at index ${index}`);
    break;
  }
}
