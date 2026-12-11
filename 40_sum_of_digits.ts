let mixedString = "a1b2c3d4e5";
let sum: number = 0;
// #1
// for (let ch of mixedString) {
//   if (/\d/.test(ch)) {
//     sum = sum + Number(ch);
//   }
// }
// console.log("sum is ", sum);

// sum = 0;
for (let ch of mixedString) {
  console.log(typeof ch); // string
  console.log("Character Code is ", ch.charCodeAt(0));
  if (ch >= "0" && ch <= "9") {
    sum = sum + Number(ch);
  }
}
console.log("sum is ", sum);
/**
 * Every character has a number behind it, called its character code.
 *  When JavaScript or TypeScript compares two strings with >= or <=,
 *  it compares those codes, not what the characters look like.
 *
 *
 */
