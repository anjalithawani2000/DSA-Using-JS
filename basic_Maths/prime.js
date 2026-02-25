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

// this code will take O(n) time complexity

//to reduce this we are using Factor method

var optimizePrime = function (x) {
  let count = 0;
  let limit = Math.sqrt(x)
  for (let i = 1; i <= limit; i++) {
    if (x % i == 0) {
      count++
      if (x / i != i) {
        count++;
      }
    }
  }

  return count == 2 ? true : false;
}

const res = optimizePrime(5);
console.log(res)