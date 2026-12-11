let num = 13;
let count = 0;
for (let i = 2; i < Math.floor(num / 2); i++) {
  if (num % i === 0) {
    count++;
  }
}
if (count === 0) console.log("Prime Number");
