let sentence = "playwright automation"; // Playwright Automation
let sentencesArray: string[] = sentence.split(" ");
let newString = "";
for (let temp of sentencesArray) {
  newString = newString + temp[0].toUpperCase() + temp.slice(1) + " ";
}
console.log(newString.toString().trim());
