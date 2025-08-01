//function reverseString(str) {
  // pehle string ko array banao, phir reverse karo, phir wapas jod do
  //return str.split('').reverse().join('');
  
//}
//console.log(reverseString("hello"));

// function isPalindrome(str) {
//     let reversed = str.split('').reverse().join('');
//     return str === reversed;
// }
// console.log(isPalindrome("MalayalaM"));

// function countVowels(str) {
//     let count = 0;
//     let vowels = 'aeiouAEIOU'
//     for(let char of str) {
//         if(vowels.includes(char))
//             count++;
//     }
//     return count;
// }
// console.log(countVowels("aeiouAEIOUAcnjni"));

// function capitalizeWords(str) {
//     return str
//       .split(' ')
//       .map(word => word.charAt(0).toUpperCase() + word.slice(1))
//       .join(' ');
// }
// console.log(capitalizeWords("iam the lord of itwa"));

// function replaceSpaces(str) {
//   return str.replace(/ /g, '-');
// }
// console.log(replaceSpaces("Hello World"));  

// function isEvenorOdd(num){
//     return num % 2 === 0 ? 'Even' : 'Odd';
// }
// console.log(isEvenorOdd(8));

// function factorial(num) {
//     let result = 1;
//     for(i=2;i<=num;i++){
//         result *= i;
//     }
//         return result;
// }
// console.log(factorial(1));

// function sumToN(n) {
//     return (n * (n + 1)) / 2;
// }
// console.log(sumToN(7));

// function numberToString(num) {
//     return num.toString();
// }
// console.log(JSON.stringify(numberToString(100)));

// function largestDigit(num) {
//   return Math.max(...num.toString().split('').map(Number));
// }
// console.log(largestDigit(58243)); 

//   let student = {
//   name: 'Majid',
//   age: 22,
//   grades: [80, 90, 85]
// };
// console.log(student);

// function averageGrade(std) {
//   let total = std.grades.reduce((a, b) => a + b, 0);
//   return total / std.grades.length;
// }

// const student = {
//   name: "Majid",
//   grades: [80, 90, 70, 85]
// };

// console.log(averageGrade(student)); 

// const student = {
//   name: "Majid"
// };

// student.greet = function () {
//   return `Hello, my name is ${this.name}`;
// };

// console.log(student.greet());

// const student = {
//   name: "Majid",
//   age: 22,
//   city: "Itwa"
// };

// printKeys(student);

// function printKeys(obj) {
//   for(let key in obj){
//     console.log(key);
//   }
// }

// function hasKey(obj, key) {
//   return key in obj;
// }

// const student = {
//   name: "Majid",
//   age: 22,
//   course: "B.Tech"
// };

// console.log(hasKey(student, "name"));   // true
// console.log(hasKey(student, "age"));    // true
// console.log(hasKey(student, "city"));   // false

// let arr = [1,2,3,4,5,6,7,8,9,10,11];

// function FirstAndlast(arr) {
//   return [arr[0], arr[arr.length - 1]];
// }
// console.log(FirstAndlast(arr));   

// let arr = [1,7,7,2,3,4,5]
// function removeDuplicates(arr) {
//   return [...new Set(arr)];
// }
// console.log(removeDuplicates(arr));

// let arr = [1,7,11,13,5,1];
// function maxInArray(arr) {
//   return Math.max(...arr);
// }
// console.log(maxInArray(arr));

// let arr = [7,2,4,69,29,11,1];

// function sortArray(arr) {
//   return arr.sort((a, b) => a - b);
// }
// console.log(sortArray(arr));

// let arr = ["Iam", "cool", "boy"];

// function joinSentence(arr) {
//   return arr.join(' ');
// }
// console.log(joinSentence(arr));

//  function printOneToHundred() {
//    for (let i = 1; i <= 100; i++) {
//      console.log(i);
//   }
//  }
//  console.log(printOneToHundred());

// let arr = [1,2,3,4,5];
// function logEachItem(arr) {
//   arr.forEach(item => console.log(item));
// }
// console.log(logEachItem(arr));

// function sumUntil(n) {
//   let sum = 0, i = 1;
//   while (i <= n) {
//     sum += i;
//     i++;
//   }
//   return sum;
// }
// console.log(sumUntil(5));

// function sumUntil(n) {
//   return (n * (n + 1)) / 2;
// }
// console.log(sumUntil(5))

// let arr = [1,2,3,4,5];
// function doubleArray(arr) {
//   return arr.map(num => num * 2);
// }
// console.log(doubleArray(arr));

// let arr = [1,2,2,3,4,5,6,6,7,7]
// function countValue(arr, value) {
//   return arr.filter(item => item === value).length;
// }
// console.log(countValue(arr, 1));

// let arr = [1,2,3,4,5,6,7];
// function squareArray(arr) {
//   return arr.map(num => num * num);
// }
// console.log(squareArray(arr));

// let arr = [1,2,3,4,5,6,7];
// function evenNumbers(arr) {
//   return arr.filter(num => num % 2 === 0);
// }
// console.log(evenNumbers(arr));

// let arr = [1,2,3,4,5,6,7];
// function totalArray(arr) {
//   return arr.reduce((acc, curr) => acc + curr, 0);
// }
// console.log(totalArray(arr));

// const arr = [1,11,17,1,2,1];
// function findGreaterThanTen(arr) {
//   return arr.find(num => num > 10);
// }
// console.log(findGreaterThanTen(arr));

// let arr = [1,2,3,4,5,6,7];
// function indexOfNumber(arr, num) {
//   return arr.findIndex(x => x === num);
// }
// console.log(indexOfNumber(arr, 7));

// const arr = [1,2,3,4,5,6,-7];
// function hasNegative(arr) {
//   return arr.some(num => num < 0);
// }
// console.log(hasNegative(arr));

// const arr = [1,2,3,4,5,6,7];
// function hasEveryPositive(arr) {
//   return arr.every(num => num > 0);
// }
// console.log(hasEveryPositive(arr));

// const arr = [[1,2,3],[2,3,4],[3,4,5]];
// function flattenArray(arr) {
//   return arr.flat();
// }
// console.log(flattenArray(arr));

// let arr = ["a","g","a","d","c"];
// function sortStrings(arr) {
//   return arr.sort();
// }
// console.log(sortStrings(arr));

// let arr = [1,2,3,4,5,6,7];
// function includesValue(arr, val) {
//   return arr.includes(val);
// }
// console.log(includesValue(arr, 7));

// function getTodayDate() {
//   let today = new Date();
//   return today.toISOString().split('T')[0];
// }
// console.log(getTodayDate());

// let date = "2025-08-01";
// function getDayOfWeek(date) {
//   let days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
//   return days[new Date(date).getDay()];
// }
// console.log(getDayOfWeek(date));

// function compareDates(d1, d2) {
//   return new Date(d1) < new Date(d2) ? d1 : d2;
// }
// console.log(compareDates("2024-08-01", "2025-08-01"));

// function addSevenDays(date) {
//   let result = new Date(date);
//   result.setDate(result.getDate() + 7);
//   return result.toISOString().split('T')[0];
// }
// console.log(addSevenDays("2025-08-01"));

// function formatDate(date) {
//   let d = new Date(date);
//   let day = String(d.getDate()).padStart(2, '0');       
//   let month = String(d.getMonth() + 1).padStart(2, '0');
//   let year = d.getFullYear();                        

//   return `${day}/${month}/${year}`;  
// }
// console.log(formatDate("2025-07-30"));

// let arr = [1, 2, 3, 4, 5, 6, 7];
// function copyArray(arr) {
//   return [...arr];
// }
// console.log(copyArray(arr));  

// let a = [44,77,88];
// let b = [34,89,77];
// function mergeArrays(a, b) {
//   return [...a, ...b];
// }
// console.log(mergeArrays(a, b));

// function sumAll(...nums) {
//   return nums.reduce((a, b) => a + b);
// }
// console.log(sumAll(1, 2, 3, 4)); 

// function add(x, y, z) {
//   return x + y + z;
// }

// let arr = [1, 2, 3];
// console.log(add(...arr)); 

// let args = [1,2,3,4,5,6,7];
// function removeFirst(...args) {
//   const [first, ...rest] = args;
//   return rest;
// }
// console.log(removeFirst(...args));

// let val = true;
// function isBoolean(val) {
//   return typeof val === 'boolean';
// }
// console.log(isBoolean(val));

// function checkTypes(...vals) {
//   return vals.map(v => typeof v);
// }
// console.log(checkTypes(1, 'hi', false, [1, 2], {a: 1}, null));

// var arr = [1,2,3,4,5,6,7];
// function indexOfVal(arr, val) {
//   return arr.indexOf(val);
// }
// console.log(indexOfVal(arr, 1));

// function toBoolean(val) {
//   return Boolean(val);
// }
// console.log(toBoolean({}));

// function toggle(val) {
//   return !val;
// }
// console.log(toggle(false));


















