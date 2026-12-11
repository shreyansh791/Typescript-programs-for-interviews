let sentence = "hello world";
let parts = sentence.split(" ");
let newString = "";
for (let part of parts) {
  newString = newString + part;
}
console.log(newString);
