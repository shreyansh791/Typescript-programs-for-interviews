let sentence = "banana apple cherry";
let fruits = sentence.split(" ").sort();
let newString = "";
for (let fruit of fruits) {
  newString = newString + fruit + " ";
}
console.log(newString.trim());
