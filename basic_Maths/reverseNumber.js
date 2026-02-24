/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  let oldnum = x;
  const INT_MIN = -(2 ** 31)
  const INT_MAX = (2 ** 31) - 1

  // add the negative sign in case of input is negative
  let sign = x < 0 ? -1 : 1;
  let rev = 0, rem;

  //convert to positive number
  x = Math.abs(x);

  while (x != 0) {
    rem = Math.floor(x % 10);
    rev = rev * 10 + rem;
    x = Math.floor(x / 10);
  }
  // check for constraints
  if (rev < INT_MIN || rev > INT_MAX) return 0;
  return rev * sign;
};

const result = reverse(-123);
console.log(result)