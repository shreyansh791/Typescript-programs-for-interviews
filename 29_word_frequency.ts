let sentence = "java typescript java javascript typescript java";
let sentences = sentence.split(" ");
let map = new Map<string, number>();
for (let word of sentences) {
  map.set(word, (map.get(word) ?? 0) + 1);
}

for (let [ch, count] of map) {
  console.log(ch, count);
}
