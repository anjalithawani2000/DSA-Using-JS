/**
 * @param {number} x
 * @return {boolean}
 */


var gcd = function (num1, num2) {
  let gcd = 0;
  let limit = Math.min(num1, num2)
  for (let i = 1; i <= limit; i++) {
    if (num1 % i == 0 && num2 % i == 0) {
      gcd = i;
    }
  }
  return gcd;

}

const result = gcd(40, 20);
console.log(result)

// The complexity of above one code is O(min(num1,num2))

// to make it effiecient we can do changes in loop

var optimizeGcd = function (num1, num2) {
  let gcd = 0;
  let limit = Math.min(num1, num2)
  for (let i = limit; i >= 1; i--) {
    if (num1 % i == 0 && num2 % i == 0) {
      gcd = i;
      break;
    }
  }
  return gcd;
}

const optResult = optimizeGcd(40, 20);
console.log(optResult)