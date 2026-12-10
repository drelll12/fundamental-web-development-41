
// function secondSmallest(numbers) {
//   let small = Infinity;
//   let second1 = Infinity;
//   for (const num of numbers) {
//     if (num < small) {
//       second1 = small;
//       small = num;
//     } else if (num > small && num < second1) {
//       second1 = num;
//     }
//   }
//   return second1 === Infinity ? null : second1;
// }
// const arr2 = ["alice and bob love leetcode", "i think so too", "this is great thanks very much"];
// console.log(secondSmallest(arr2));



function theBiggest(numbers){
    let biggest = Infinity;
    let max = Infinity
    for(const num of numbers) {
        if(num < biggest){
            max = biggest;
            biggest = num;
        } else  if (num > biggest || num < max) {
            max = num;
        }
    }
    return max === Infinity ? null : max;


}
const numbers = ["alice and bob love leetcode", "i think so too", "this is great thanks very much"]
console.log(theBiggest(numbers));