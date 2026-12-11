let countries = [
  "India",
  "Bangladesh",
  "Srilanka",
  "Australia",
  "Germany",
  "United States",
];
console.log(countries.sort()); // sorts in alphabetical order ascending
// By default, sort() converts every element to a string and compares them by their UTF-16 code units, character by character from the left.
console.log(countries.sort((a, b) => b.localeCompare(a)));

"Apple".localeCompare("Banana"); // -1 → like "Apple − Banana < 0" → Apple is "smaller" → goes first

let numbers = [10, 30, 50, 60, 20, 80, 70];
console.log(numbers.sort((a, b) => a - b)); // sorts in ascending order
console.log(numbers.sort((a, b) => b - a)); // sorts in descending order
