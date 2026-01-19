function sum(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total;
}

function maxValue(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

function toBinary(num) {
  return num.toString(2);
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function capitalizeWords(text) {
  if (!text) {
    return "";
  }
  const words = text.split(" ");
  const result = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    result.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return result.join(" ");
}

function isPalindrome(text) {
  let reversed = text.split("").reverse().join("");
  return text === reversed;
}

function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const result = [0, 1];

  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}

function filterArray(arr, condition) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (condition(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(sum([1,2,3]));
console.log(isPalindrome("level"));
