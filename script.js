const e = require("express");

let num1 = 123;
let num2 =7;
console.log(num1 + num2);
let x = 0;
if (!x) {
    console.log("invalid");

}
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    console.log(i);

}
let nums = [1, 2, 3, 4, 5];
console.log(nums.filter(n => n % 2 === 0));

const arr1 = [1, 2, 3], arr2 = [4, 5, 6]
let merged = [...arr1, ...arr2];
console.log(merged);

function getDay(num) {
    switch (num) {
        case 1:
            return "sunday";
        case 2:
            return "monday";
        case 3:
            return " tuesday";
        case 4:
            return "wednasday";
        case 5:
            return "thursday";
        case 6:
            return "friday";
        case 7:
            return "saturday";
        default:
            return "invalid day"; 
        }
}
 console.log(getDay(2));

    let words = ["a","ab","abc"];
    let lengths = words.map(function(word){
        return word.length;

    })
    console.log(lengths);
     
    let n=15;
    if(n % 3 === 0 && n % 5 === 0);
    console.log("divisble by both");
    

    let num =5;
    console.log(num**2);
    
     const person ={
        name:"john",
        age:25

     }
     console.log(person.name + " is " + person.age + " years old ");
     
     function sum(a, b, c, d, e){
        return (a + b + c + d + e)
     };

    
    console.log(sum(1, 2, 3, 4, 5));
     
    function success (){
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve("success");

            }, 3000);
        });
    }
    console.log(success);


    let arr = [1, 3, 7, 2, 4];

    console.log(Math.max(...arr));
     
    
let object  ={
    name: "john",
    age:30,

}
console.log(Object.keys(object));

let y ="the quick brown fox"

console.log(y.split(" "));

    
1-foreach: uses a array method "callback" function and cant use break or continue
for...of:allows break and continue and works with async and await waits for eaxh await

2-Hoisting:Hoisting is function declarations to the top of their scope before execution.

TDZ: The period between entering the scope and initializing a `let` or `const` variable.


console.log(a); 
var a = 10;

console.log(b); 
let b = 20;
3- loose equality(==)
compares values after performing type coercion when necessary
strict equality(===)
compares both value and data type without type coercion

    4-try-catch is used to handle errors in js  without stopping the program
    
     In async  operations async or await try-catch helps catch errors such as failed API

 5-1. Type Conversion:means changing a value from one data type to another manually.

let num = Number("123");
console.log(num); 
2. Type Coercion: means Js  automatically converts a value from one data type to another.

let result = "5" + 2;
console.log(result); 

    
    
    


