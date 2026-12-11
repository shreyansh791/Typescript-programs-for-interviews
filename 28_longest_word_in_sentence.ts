let sentence = "Playwright makes automation easy";
let sentences = sentence.split(" ");
let longest = 0;
let longestWord = "";
for (let part of sentences) {
  if (longest < part.length) {
    longest = part.length;
    longestWord = part;
  }
}
console.log("longest word in sentence is ", longestWord);
console.log("length of longest word in sentence is ", longest);


