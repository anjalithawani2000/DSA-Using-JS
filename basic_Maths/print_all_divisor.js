/**
 * @param {number} x
 * @return {boolean}
 */


var divisor = function (x) {
  let divisor = []
  for (let i = 1; i <= x; i++) {
    if (x % i == 0) divisor.push(i)
  }
  return divisor
}

// this code will take O(n) time complexity

//to reduce this we are using multiplier method

var optimizeDivisor = function (x) {
  let divisor = [];
  let limit = Math.sqrt(x)
  for (let i = 1; i <= limit; i++) {
    if (x % i == 0) {
      divisor.push(i);
      if (x / i != i) {
        divisor.push(Math.floor(x / i))
      }
    }
  }
  return divisor.sort((a, b) => a - b);

}
const result = optimizeDivisor(35);
console.log(Math.sqrt(6))