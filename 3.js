// function add() {
//     var a= 10;
//     if (true) {
//         var a = 10;
//         let b = 20;
//         console.log(a);
//         console.log(b);
//     }

//     console.log(a);
//     console.log(b);

// }
// add();

// function iseven(n){
//     return (n % 2==0)
// }
// var n = 100;
// iseven(n) ?
// console.log("even"):
// console.log("odd");

function add() {
    var a = 10;
    let b = 20;
    if (true){
        var a = 20;
        let b = 10;
        console.log(a);
        console.log(b);
    }
    console.log(a);
    console.log(b);    
}
// add()


function calculator() {
    var a = 5;
    var b = 5;
    if (true){
        let a = 1;
        let b = 2;
        console.log(a + b);
        console.log(a - b);
    }
    console.log(a + b);
    console.log(a - b);
    console.log(Math.floor(Math.random()*10000));
    
    
}
calculator()