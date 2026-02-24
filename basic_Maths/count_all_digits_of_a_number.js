// Problem Statement: Given an integer N, return the number of digits in N.

function countAllDigit(num) {
  num = parseInt(num)
  if (num === 0) return 1;
  let count = 0, rem;
  while (num > 0) {
    count++;
    num = Math.floor(num / 10);
  }
  return count
}

const result = countAllDigit(8000)
console.log("The Total digit:", result)