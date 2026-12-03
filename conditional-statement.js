// CONDITIONAL STATEMENT  : Untuk memberikan keputusan

// if
const age = 20;
if (age >= 17) {
  console.log("You can create an identify card");
  console.log(">>>");
}

if (age >= 17) console.log("You can create an identify card");

// If Else
/*
Syntax:

if(condition){
Block of code
}else{
Block of code    
}
*/

const totalPrice = 100000;
const paymentCustomer = 100000;

if (paymentCustomer > totalPrice) {
  console.log("Payment Success");
} else {
  console.log("Payment Failed");
}

//Nested if
/*
Syntax :

if(condition){
Block of code
}else if(condition){
Block of code
}else if(condition){
Block of code
}...{
}else {Block of code
}

*/

const examscore = 100;
if (examscore >= 90) {
  console.log("Grade :A");
} else if (examscore > 80) {
  console.log("Grade :B");
} else if (examscore >= 70) {
  console.log("Grade :C");
} else {
  console.log("Grade :D");
}

// Switch Case

const grade = "C";

switch (grade) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Good");
    break;
  case "C":
    console.log("Average");
    break;
  default:
    console.log("Lowest");
}
