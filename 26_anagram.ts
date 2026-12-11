let firstWord = "listen";
let secondWord = "silent";
let isAnagram = true;
if (firstWord.length != secondWord.length) {
  isAnagram = false;
}
const str1: string = [...firstWord].sort().join("");
const str2: string = [...secondWord].sort().join("");

if (str1 !== str2) {
  isAnagram = false;
}
console.log(isAnagram);
