// Nomor 1

function calculate_area(length,width){
 return length * width;   
}


const length = 5;
const width = 3;
const area = calculate_area(length, width);

console.log("Output :", area);  

// Nomor 2

function calculate_area(length, width){
    return 2 * (length + width);
}

const length1 = 5;
const width1 = 3;
const area1 = calculate_area(length1, width1);

console.log(area1);


// Nomor 3

let radius = 5;
let diameter = 2 * radius;
let circumference = 2 * 3.14159 * radius;
let area2 =3.14159 * radius * radius;

console.log(diameter, circumference, area2);
  
// Nomor 4 

function pengurangan (a, b){
    console.log(180 - (a + b));
}

pengurangan(80, 65);

// Nomor 5 

function convertDays(totalDays) {
  const years = Math.floor(totalDays / 365);
  const remainingDays = totalDays % 365;
  const months = Math.floor(remainingDays / 30);
  const days = remainingDays % 30;

  console.log(`${years} year, ${months} month, ${days} day(s)`);
}

convertDays(400);
convertDays(366); 


// Nomor 6

function getDateDifference(date1, date2) {
  const diffTime = Math.abs(new Date(date2) - new Date(date1));
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  console.log(diffDays);
}

getDateDifference("2022-01-20", "2022-01-22");
