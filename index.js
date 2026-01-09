// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

function reverseStringFunc(str) {
  let reverseStr = "";
  for (let index = str.length - 1; 0 <= index; index--) {
    const element = str[index];
    reverseStr += element;
  }
  return reverseStr;
}
console.log(reverseStringFunc("Hello"));

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

// Solution:

function countVowels(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char.toLowerCase())) {
      count++;
    }
  }
  return count;
}
const result = countVowels("hello");
console.log(result);

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function palindromeCheckFunc(str) {
  let reverseStr = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
  }

  return str === reverseStr;
}

console.log(palindromeCheckFunc("madam")); // true
console.log(palindromeCheckFunc("hello")); // false

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.

// Example:

// Input: [5, 1, 9, 3]
// Output: 9

function FindMaxNumberFunc(arr) {
  let maxNumber = arr[0];
  for (const number of arr) {
    if (maxNumber < number) {
      maxNumber = number;
    }
  }
  return maxNumber;
}
console.log(FindMaxNumberFunc([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

function removeDuplicateFunc(array) {
  let removeDuplicate = [];

  for (const number of array) {
    if (!removeDuplicate.includes(number)) {
      removeDuplicate.push(number);
    }
  }
  return removeDuplicate;
}

console.log(removeDuplicateFunc([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

// Example:

// Input: [1, 2, 3, 4]
// Output: 10

function sumFunc(arr) {
  let sum = 0;
  for (const num of arr) {
    sum += num;
  }
  return sum;
}
console.log(sumFunc([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

function EvenNumberFunc(arr) {
  let evenNum = [];
  for (const num of arr) {
    if (num % 2 === 0) {
      evenNum.push(num);
    }
  }
  return evenNum;
}
console.log(EvenNumberFunc([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

function capitalizeFirstLetterFunc(str) {
  let capitalizeStr = "";

  let divideStr = str.split(" ");
  for (const arr of divideStr) {
    let capitalize = arr[0].toUpperCase() + arr.slice(1);
    capitalizeStr += capitalize + " ";
  }

  return capitalizeStr;
}
console.log(capitalizeFirstLetterFunc("hello world"));

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

function factorialFunc(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result = result * i;
  }

  return result;
}

console.log(factorialFunc(5));

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.

// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

function pingPongFunc() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}

pingPongFunc();
