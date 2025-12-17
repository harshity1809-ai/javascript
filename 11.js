// let obj = {
//     a:1,
//     b:2,
//     c:3
// };

// // for in loop
// for(let chintu in obj){
//     console.log(chintu, obj[chintu]);
    
// }

// function calAvg(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     return sum / arr.length;
// }

// const arr = [10, 20, 30, 40, 50];
// const average = calAvg(arr);

// console.log("Average:", average);
function average(marks) {
    var marks = [10,2,30,40,50,60];
    let sum = 0;
    for(let i = 0; i<marks.length;i++){
        sum += marks[i];
    }
    return sum/ marks.length;
}
const marks = average(marks);
