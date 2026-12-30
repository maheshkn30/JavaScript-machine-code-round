console.log("hello world");

// 1. Find the largest and smallest word in a Array
let arr = ["hello", "small", "javascript", "programming"];
let largestWord = arr.reduce((a, b) => (a.length > b.length ? a : b));
let smallestWord = arr.reduce((a, b) => (a.length < b.length ? a : b));
console.log("Largest word:", largestWord);
console.log("Smallest word:", smallestWord);

// Find the Larget number in Array
let number = [1, 2, 3, 4, 5];
let largestNum = number.reduce((a, b) => (a > b ? a : b));
console.log("Largest number:", largestNum);

// Find the Smallest number in Array
let smallestNum = number.reduce((a, b) => (a < b ? a : b));
console.log("Smallest number:", smallestNum);

// 2. Find the sum of all the numbers in an Array
let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((a, b) => a + b, 0);
console.log("Sum of numbers:", sum);

// 3. Find the average of all the numbers in an Array
let average = sum / numbers.length;
console.log("Average of numbers:", average);

// 4. Find the number of occurrences of a specific word in an Array
let wordToCount = "hello";
let occurrences = arr.filter((word) => word === wordToCount).length;
console.log(`Occurrences of "${wordToCount}":`, occurrences);

// 5. Find the longest and shortest word in a String
let str = "The quick brown fox jumps over the lazy dog";
let words = str.split(" ");
let longestWord = words.reduce((a, b) => (a.length > b.length ? a : b));
let shortestWord = words.reduce((a, b) => (a.length < b.length ? a : b));
console.log("Longest word:", longestWord);
console.log("Shortest word:", shortestWord);

// 6. Find the number of vowels in a String
let vowelCount = str.match(/[aeiouAEIOU]/g)?.length || 0;
console.log("Number of vowels:", vowelCount);

// 7. Find the number of consonants in a String
let consonantCount =
  str.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g)?.length || 0;
console.log("Number of consonants:", consonantCount);

// 8. Find the number of words in a String
let wordCount = words.length;
console.log("Number of words:", wordCount);

// 9. Find the number of sentences in a String
let sentenceCount = str.split(/[.!?]+/).filter(Boolean).length;
console.log("Number of sentences:", sentenceCount);

// 10. Find the number of paragraphs in a String
let paragraphCount = str.split(/\n+/).filter(Boolean).length;
console.log("Number of paragraphs:", paragraphCount);

// 11. Find the number of characters in a String
let characterCount = str.length;
console.log("Number of characters:", characterCount);

// 12. Find the number of spaces in a String
let spaceCount = str.split(" ").length - 1;
console.log("Number of spaces:", spaceCount);

// 13. Find the number of digits in a String
let digitCount = str.match(/\d/g)?.length || 0;
console.log("Number of digits:", digitCount);

// 14. Find the number of special characters in a String
let specialCharacterCount = str.match(/[^a-zA-Z0-9\s]/g)?.length || 0;
console.log("Number of special characters:", specialCharacterCount);

// 15. Find the number of uppercase letters in a String
let uppercaseCount = str.match(/[A-Z]/g)?.length || 0;
console.log("Number of uppercase letters:", uppercaseCount);

// 16. Find the number of lowercase letters in a String
let lowercaseCount = str.match(/[a-z]/g)?.length || 0;
console.log("Number of lowercase letters:", lowercaseCount);

// 17. Find the number of words that start with a specific letter in a String
let letterToCount = "t";
let wordsStartingWithLetter = words.filter((word) =>
  word.toLowerCase().startsWith(letterToCount.toLowerCase()),
).length;
console.log(
  `Number of words starting with "${letterToCount}":`,
  wordsStartingWithLetter,
);

// Remove Duplicate in String
function removeDuplicates(str) {
  return [...new Set(str)].join("");
}

console.log(removeDuplicates("programming"));

// 18.  Find the Number how many times a specific letter appears in a String
let letterToCountInString = "o";
let letterOccurrences =
  str.match(new RegExp(letterToCountInString, "gi"))?.length || 0;
console.log(
  `Number of occurrences of "${letterToCountInString}":`,
  letterOccurrences,
);

// 19. palindrome check
function isPalindrome(str) {
  const cleanedStr = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const reversedStr = cleanedStr.split("").reverse().join("");
  return cleanedStr === reversedStr;
}

let palindromeString = "A man, a plan, a canal, Panama";
console.log(
  `"${palindromeString}" is a palindrome:`,
  isPalindrome(palindromeString),
);

// 20. DSA
// FInd the factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}
let numberForFactorial = 5;
console.log(
  `Factorial of ${numberForFactorial}:`,
  factorial(numberForFactorial),
);

// Find the Fibonacci sequence up to a certain number
function fibonacci(n) {
  let sequence = [0, 1];
  while (sequence.length < n) {
    sequence.push(
      sequence[sequence.length - 1] + sequence[sequence.length - 2],
    );
  }
  return sequence;
}
let numberForFibonacci = 10;
console.log(
  `Fibonacci sequence up to ${numberForFibonacci}:`,
  fibonacci(numberForFibonacci),
);

// Find the GCD of two numbers
function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}
let number1 = 48;
let number2 = 18;
console.log(`GCD of ${number1} and ${number2}:`, gcd(number1, number2));

// Find the LCM of two numbers
function lcm(a, b) {
  return (a * b) / gcd(a, b);
}
console.log(`LCM of ${number1} and ${number2}:`, lcm(number1, number2));

// Find the prime numbers up to a certain number
function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}
let numberForPrimes = 20;
console.log(`Prime numbers up to ${numberForPrimes}:`, [
  ...Array(numberForPrimes)
    .fill()
    .map((_, i) => i + 1)
    .filter(isPrime),
]);

// Binary Search
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}
let sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
let targetElement = 7;
console.log(
  `Index of ${targetElement} in the sorted array:`,
  binarySearch(sortedArray, targetElement),
);

// Bubble Sort
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
let arrayToSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Sorted array:", bubbleSort(arrayToSort));

// Merge Sort
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  let merged = [];
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      merged.push(left[i]);
      i++;
    } else {
      merged.push(right[j]);
      j++;
    }
  }
  return merged.concat(left.slice(i)).concat(right.slice(j));
}
let arrayToMergeSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Merged array:", mergeSort(arrayToMergeSort));

// Quick Sort
function quickSort(arr) {
  if (arr.length <= 1) return arr;
  let pivot = arr[Math.floor(arr.length / 2)];
  let left = arr.filter((x) => x < pivot);
  let middle = arr.filter((x) => x === pivot);
  let right = arr.filter((x) => x > pivot);
  return [...quickSort(left), ...middle, ...quickSort(right)];
}
let arrayToQuickSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Quick sorted array:", quickSort(arrayToQuickSort));

// Insertion Sort
function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
let arrayToInsertionSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Insertion sorted array:", insertionSort(arrayToInsertionSort));

// Selection Sort
function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}
let arrayToSelectionSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Selection sorted array:", selectionSort(arrayToSelectionSort));

// Heap Sort
function heapSort(arr) {
  let n = arr.length;
  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i);
  }
  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}
function heapify(arr, n, i) {
  let largest = i;
  let left = 2 * i + 1;
  let right = 2 * i + 2;
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}
let arrayToHeapSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Heap sorted array:", heapSort(arrayToHeapSort));

// Counting Sort
function countingSort(arr) {
  let max = Math.max(...arr);
  let min = Math.min(...arr);
  let range = max - min + 1;
  let count = new Array(range).fill(0);
  let output = new Array(arr.length);

  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++;
  }

  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }

  for (let i = arr.length - 1; i >= 0; i--) {
    output[count[arr[i] - min] - 1] = arr[i];
    count[arr[i] - min]--;
  }

  return output;
}
let arrayToCountingSort = [64, 34, 25, 12, 22, 11, 90];
console.log("Counting sorted array:", countingSort(arrayToCountingSort));

// Promises
function asyncOperation(resolve, reject) {
  try {
    let a = true;
    if (a) {
      resolve("Operation successful");
    } // Simulate an asynchronous operation
    else {
      reject("Operation failed");
    }
  } catch (error) {
    reject(error);
  }
}
