/**
 * @param {number} x
 * @return {boolean}
 */
var isPrime = function (x) {
  let count = 0;
  for (let i = 1; i <= x; i++) {
    if (x % i == 0) count++;
  }
  return count == 2 ? true : false
}

const res = isPrime(5);
console.log(res)