function lowestHighest(arr) {
  if (arr.length === 0) return null;
  let highest = arr[0];
  let sum = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > highest) highest = number = arr[i];

   
  }
  
  return {highest};
}

const arr =  ["alice and bob love leetcode", "i think so too", "this is great thanks very much"];
console.log(lowestHighest(arr));



const temporary = [1000,10,100];
temporary.push(1);
temporary.sort();
temporary.pop();
console.log(temporary)