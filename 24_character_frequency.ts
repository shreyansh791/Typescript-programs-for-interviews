let word: string = "automation";
let obj: Record<string, number> = {};
for (let ch of word) {
  obj[ch] = (obj[ch] ?? 0) + 1;
}

for (const [ch, count] of Object.entries(obj)) {
  console.log(`${ch}: ${count}`);
}

// option 2 using map
console.log(
  "************************************************************************",
);
let word2: string = "automation";
let map = new Map<string, number>();

for (let element of word2) {
  map.set(element, (map.get(element) ?? 0) + 1);
}

for (let [ch, count] of map) {
  console.log(ch, count);
}
