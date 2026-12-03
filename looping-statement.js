// Task. Untuk menampilkan kalimat 'Hello, JCWD!' sebanyak 100x
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');
//console.log('Hello, JCWD!');

// FOR LOOP
/*

  Syntax:
  for(first condition; condition; exit way){
  Block of code/task
  }
  */

// i=1; 1<=10? true
// i=2; 2<=10? true
// i=3; 3<=10? true
// i=10; 10<=10? true
// i=11; 11<=10? false

for (let i = 1; i <= 10; i++) {
  console.log("Hello, World!");
}

// i=0; 0<3? true
// i=3; 0<3? false

for (let i = 0; i < 3; i++) {
  console.log(i);
}

// for(let i=0; i<3; i--){
// console.log(i);
// }

// for(let i=-10; i<10; i--){
//  console.log(i);
//}

for (let i = 1; i <= 10; i++) {
  console.log("Halo, darel");
}

// WHILE LOOP
/* 
   syntax:
   while(condition){
   Block of code/task
   }

*/
let i = 1;
while (i < 5) {
  console.log("Hello, JCWD!");
  i++;
}

// DO WHILE
/*
    Syntax:
    do{
    Block of code/task
    }while(condition)
*/
let init = 0;
do {
  console.log(init);
  init++;
} while (init <= 5);

{
  let i = 0;
  while (i < 0) {
    console.log(i);
    i++;
  }
}
