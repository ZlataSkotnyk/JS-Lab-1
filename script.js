// Declare and Use Variables
let studentName = "Zlata"
let studentAge = 20
let isEnrolled = true

console.log(studentName);
console.log(studentAge);
console.log(isEnrolled);

// Demonstrate Data Types
let fruit = "Banana"
let numbers = 5
let myFloat = 5.3
let myBoolean = true
let fruits = ["banana","apple","orange"]
let myObject = {day: "26", month: "Oct", year: "2005"}

console.log(fruit);
console.log(numbers);
console.log(myFloat);
console.log(myBoolean);
console.log(`I like those fruits - ${fruits[0]}, ${fruits[1]}, ${fruits[2]}`);
console.log(`My birthday is ${myObject.day} ${myObject.month} ${myObject.year}`);

// Use Basic Operators
let a = 5
let b = 4
let c = a+b
let d = a-b
let e = a*b
let f = a/b
let g = a<b
let h = a>b
let i = a===b
let j = a!==b
let k = (!(a<b || a===b)) 
let l = a!==b && (a>b)
console.log(c, d, e, f, g, h, i, j, k, l);