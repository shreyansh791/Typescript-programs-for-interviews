let sentence = "level madam test civic";
let parts = sentence.split(" ");

for (let eachPart of parts) {
  let reverseString = "";
  for (let ch of eachPart) {
    reverseString = ch + reverseString;
  }
  if (eachPart === reverseString) {
    console.log("palindrome found ", eachPart);
  }
}
