//PRIMITVE DATA TYPES
// - STRING
// - NUMBER
// - BOOLEAN
// - UNDEFINED & NULL
 //string  : tipe data yang nilainya diapit dengan '..' / "..." / `...`
 let campusName = `Purwadhika BSD`;
 console.log(typeof campusName);
 let randomString = '12345';
 console.log(typeof randomString);

 //apapun type stringnya pasti yang akan muncul cuma (STRING)

 //NUMBER
let score = 100;
let discount = 10.5;

// desimal maupun angka, tetap yang muncul cuma (NUMBER)
 
console.log(typeof score);
console.log(typeof discount);

//BOOLEAN : tipe data yang berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;

// UNDEFINED & NULL

let startNumber; 
let endNumber = null;

//jika dibagian variable tidak punya data lantas kita ingin menampilkannya maka yang muncul cuma undefined/data tidak muncul

console.log(startNumber);
startNumber = 1000;






// STRING LITERALS
let fullname = 'Darel';
let address = 'BSD';
let age = 18;

//Halo, nama saya adalah fullname. Rumah saya ada di address, dan umur saya yaitu age.
console.log('halo, nama saya adalah ' + fullname + '. Rumah saya ada di ' + address + ", dan umur saya yaitu " + age )
console.log(`Halo, nama saya adalah ${fullname}. Rumah saya ada di ${address}, dan umur saya yaitu ${age}`) 
console.log(`halo saya adalah ${fullname}. dan saya suka sekali bermain di ${address}, dan umur saya adalah ${age} tahun`)