let word = "madam";

// 1. split (closest to toCharArray of java)
const chars1: string[] = word.split(""); // ['h','e','l','l','o']

// 2. Spread operator
const chars2: string[] = [...word];

// 3. Array.from
const chars3: string[] = Array.from(word);

console.log(chars1);
console.log(chars2);
console.log(chars3);
/**
 * 
 * For DSA or LeetCode-style problems with ASCII input, index the string directly. If you need to change characters, use split("").
For general app code that might see emoji or other Unicode, use [...str] or for...of.
For counting or comparing characters, charCodeAt(i) with an array like new Array(26).fill(0) is the fastest pattern, the same as the c - 'a' trick in Java.

 */
