let sentence = "Hello World";
let parts = sentence.split(" ");
let finalString = "";
for (let eachPart of parts) {
  let reverseString = "";
  for (let ch of eachPart) {
    reverseString = ch + reverseString;
  }
  finalString = finalString + reverseString + " ";
}
console.log(finalString.trim());
