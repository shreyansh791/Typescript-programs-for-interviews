let str = "Playwright";
let reverseString = "";
for (let char of str) {
  reverseString = char + reverseString;
}
console.log("Palindrome string is ", reverseString);
// way2
for (let i = 0; i < str.length; i++) {
  reverseString = str.charAt(i) + reverseString;
}
console.log("Palindrome string is ", reverseString);
