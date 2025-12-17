// let obj = {};
// console.log(obj, typeof obj);

let obj = {
    name:"harhsit",
    age: 19,
    hobby: ["a", "b"],
    status: true,
    add:{
        pin:123,
    }
};
// read
console.log(obj);

// method1
// dot notation
console.log(obj.name);
console.log(obj.add.pin);


// bracket notation

console.log(obj["hobby"]);

// update

obj.name = "shiv"
console.log(obj);

obj.name = "rahul"
obj.email = "11"
console.log(obj);

// delete

delete obj.name;
console.log(obj);






