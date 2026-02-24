/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
  oldnum = x;
  const INT_MIN = -(2 ** 31)
  const INT_MAX = (2 ** 31) - 1
  let rev = 0, rem;
  let sign = x < 0 ? "-" : ""
  x = Math.abs(x);
  while (x != 0) {
    rem = x % 10;
    rev = rev * 10 + rem;
    x = Math.floor(x / 10)
  }
  if (x < INT_MIN || x > INT_MAX) return 0
  rev += sign;
  return oldnum == rev ? true : false;


};

const result = isPalindrome(10);
console.log(result)

