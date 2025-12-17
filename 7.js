// 1) creat
let arr = [1,2,3,4,5];
// 2) read
console.log(arr);
//  access by index(0,1,2,3..)
console.log(arr[3]);

// add from Rhs/ end

arr.push(10);
console.log(arr);

// add from lhs/ end
arr.unshift(4);
console.log(arr);

// delete 
// pop delete and return form lhs
let x = arr.pop()
console.log(arr , x);

// shift delete and return form rhs
let y = arr.shift()
console.log(arr , y);


