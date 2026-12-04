// Nomor 1

let number1 = 25; 

if (number1 % 2 === 0) {
  console.log(`${number1} → even number`);
} else {
  console.log(`${number1} → odd number`);
}

// Nomor 2 

let number = 1; 
let isPrime = true;

if (number <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log(`${number} is a prime number`);
} else {
  console.log(`${number} is not a prime number`);
}

// Nomor 3


let N = 5;
let total = 0;
let proses = "";

for (let i = 1; i <= N; i++) {
  total += i;
  proses += i;

  if (i < N) {
    proses += " + "; 
  }
}

console.log(`${N} → ${proses} = ${total}`);
 

// Nomor 4

let number2 = 6;
let hasil = 1;
let proses1 = "";

for (let i = number2; i >= 1; i--) {
  hasil *= i; 
  proses += i;

  if (i > 1) {
    proses1 += " x "; 
}

console.log(`${number2}! → ${proses} = ${hasil}`);

}

// Nomor 5


let Num = 15;
let a = 0;  
let b = 1; 
let deret = [];

for (let i = 1; i <= Num; i++) {
  deret.push(b); 
  let next = a + b; 
  a = b;        
  b = next;        
}

console.log(`Deret ${Num} angka Fibonacci pertama: ${deret.join(", ")}`);
console.log(`${Num} → ${deret[N - 1]}`); 
