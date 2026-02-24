/**
 * @param {number} x
 * @return {boolean}
 */
var isArmstrong = function (x) {
  let oldnum = x;
  let rem, rev = 0, count = 0;
  //count the number
  while (x != 0) {
    x = Math.floor(x / 10)
    count++;
  }
  x = oldnum;
  while (x != 0) {
    rem = x % 10;
    rev = rev + Math.pow(rem, count)
    x = Math.floor(x / 10);
  }
  return oldnum == rev ? true : false
}

const result = isArmstrong(34);
console.log(result)