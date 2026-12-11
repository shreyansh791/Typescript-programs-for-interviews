let integerNumber: number = 987654321;
let reverseNumber: number = 0;

while (integerNumber > 0) {
  let lastDigit = integerNumber % 10;
  reverseNumber = reverseNumber * 10 + lastDigit;
  integerNumber = Math.floor(integerNumber / 10);
}
console.log(reverseNumber);

/*
The difference is due to integer division in Java vs. floating-point division in TypeScript (JavaScript).
JavaScript/TypeScript uses floating-point division by default. Even if both operands are integers, the result can be a decimal.
* */
