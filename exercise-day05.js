// Nomor 1

function lowestHighest(arr) {
  if (arr.length === 0) return null;

  let lowest = arr[0];
  let highest = arr[0];
  let sum = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < lowest) lowest = lowest = arr[i];
    if (arr[i] > highest) highest = highest = arr[i];
    sum += arr[i];
  }
  const average = sum / arr.length;
  return { highest, lowest, average };
}

const arr = [12, 5, 23, 18, 4, 45, 32];
console.log(lowestHighest(arr));

// Nomor 2

function fruitsWord(words) {
  if (!words || words.length === 0) return "";
  if (words.length === 1) return words[0];
  if (words.length === 2) return `${words[0]} ${words[1]}`;

  const first = words.slice(0, -1);
  const second = words[words.length - 1];
  return `${first.join(",")}, and ${second}`;
}

const arr1 = ["apple", " Banana", " Grapes", "Cherry"];
console.log(fruitsWord(arr1));

//Nomor 3

function secondSmallest(numbers) {
  let small = Infinity;
  let second1 = Infinity;
  for (const num of numbers) {
    if (num < small) {
      second1 = small;
      small = num;
    } else if (num > small && num < second1) {
      second1 = num;
    }
  }
  return second1 === Infinity ? null : second1;
}
const arr2 = [1, 2, 3, 4, 5, 6];
console.log(secondSmallest(arr2));

// Nomor 4

function calculate(arr1, arr2) {
  return arr1.map((val, idx) => val + arr2[idx]);
}
console.log(calculate([1, 2, 3], [3, 2, 1]));

// Nomor 5

function push(arr, newElement) {
  const result = [...arr];
  if (!result.includes(newElement)) {
    result.push(newElement);
  }
  return result;
}

console.log(push([1, 2, 3, 4], 5));

// Nomor 1 Slide 2

function sumNumbers(arr) {
  return arr.reduce((sum, item) => {
    return typeof item === "number" && !Number.isNaN(item) ? sum + item : sum;
  }, 0);
}
const mixedArray = ["3", 1, "string", null, false, undefined, 2];
console.log(sumNumbers(mixedArray));

// Nomor 2 Slide 2

function insertWithMaxSize(maxSize, ...number) {
  return number.slice(0, maxSize);
}

const result = insertWithMaxSize(5, 4, 3, 10, 12, 14, 55, 44);
console.log(result);

// Nomor 3 slide 2

function combineArrays(arr1, arr2) {
    return arr1.concat(arr2)
//   return [...arr1, ...arr2];
}

console.log(combineArrays([1, 2, 3], [4, 5, 6]));

// Nomor 4 Slide 2

const angka = [1, 2, 2, 2, 3, 3, 4, 5, 5];

const elemenDuplikat = angka.filter((item, index) => {
  return angka.indexOf(item) !== index;
});

console.log([...new Set(elemenDuplikat)]);

// Nomor 5 Slide 2

function arrayDifference(arr3, arr4) {
  const set1 = new Set(arr3);
  const set2 = new Set(arr4);

  const diff1 = arr3.filter((item) => !set2.has(item));
  const diff2 = arr4.filter((item) => !set1.has(item));

  return [...diff1, ...diff2];
}

const arr3 = [1, 2, 3, 4, 5];
const arr4 = [3, 4, 5, 6, 7];
console.log(arrayDifference(arr3, arr4));

// Nomor 1 Slide 3


function getPrimitives(arr) {
  return arr.filter(item => 
    item === null || (typeof item !== 'object' && typeof item !== 'function')
  );
}

// Example usage:
let arr5 = [1, [], undefined, {}, "string", {}, []];
console.log(getPrimitives(arr5)); // Output: [1, undefined, "string"]

// Nomor 2 Slide 3

function sumDuplicates(arr) {
  // Count occurrences of each number
  const counts = {};
  for (const num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }

  // Sum all numbers that appear more than once
  return arr.reduce((sum, num) => {
    return counts[num] > 1 ? sum + num : sum;
  }, 0);
}

// Example usage:
let arr6 =[10, 20, 40, 10, 50, 30, 10, 60, 10];
console.log(sumDuplicates(arr6)); // Output: 40


// Nomor 3 Slide 3

function playRPS(playerChoice) {
  const choices = ['rock', 'paper', 'scissor'];
  const player = playerChoice.toLowerCase();
  const computer = choices[Math.floor(Math.random() * choices.length)];

  // Handle a tie
  if (player === computer) {
    return 'Draw';
  }

  // Winning conditions for the player
  if (
    (player === 'rock' && computer === 'scissor') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissor' && computer === 'paper')
  ) {
    return 'Win';
  }

  return 'Lose';
}

// Example usage:
console.log(playRPS('rock')); // Output: 'Win', 'Lose', or 'Draw'