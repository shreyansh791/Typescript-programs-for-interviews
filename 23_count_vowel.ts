let str = "automation";
let count = 0;
for (let ch of str) {
  if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
    count = count + 1;
  }
}
console.log(count);
count = 0;

for (let ch of str) {
  if ("aeiou".includes(ch)) {
    count = count + 1;
  }
}
console.log(count);
