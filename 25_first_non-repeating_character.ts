let str = "aaabbccfddeen";
let duplicates: string[] = [];

for (let i = 0; i < str.length; i++) {
  let count = 0;
  for (let j = i + 1; j < str.length; j++) {
    if (str[i] === str[j] && !duplicates.includes(str[i])) {
      count = count + 1;
      duplicates.push(str[i]);
    }
  }
  if (count == 0 && !duplicates.includes(str[i])) {
    console.log(str[i]);
    break;
  }
  count = 0;
}
