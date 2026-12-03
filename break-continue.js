// BREAK    : Menghentikan Looping
// CONTINUE : Melewati 1x looping

// BREAK
for(let i=5; i<=10; i++){
    console.log(i); // 5 -> 6 -> 7
    if(i === 7) break;
}

// CONTINUE
for(let i=5; i<=10; i++){
    if(i === 7) continue;
    console.log(i);
}


const randomStr = 'Belajar WebDev';
console.log(randomStr[0]);
console.log(randomStr[1]);
console.log(randomStr[2]);

console.log(randomStr[13])
for(let i=0; i<randomStr.length; i++){
    console.log(randomStr[i]);
}

