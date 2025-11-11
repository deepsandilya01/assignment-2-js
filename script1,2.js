// 1. Basic Operators (Arithmetic, Assignment, Increment, Decrement, Comparison, Logical, Bitwise)
// a.Create two numbers a = 10 and b = 3.
// Perform and log: a + b, a - b, a * b, a / b, a % b.
let a = 10;
let b = 3;
console.log(a+b , a-b , a*b , a/b , a%b);
// o/p= 13, 7, 30, 3.3333333333333335, 1




// b.Write: let x = 5; x = x + 3;
// Now rewrite the same using +=.
// Do the same for -=, *=, /=.
let x = 5;
console.log(x = x+3);
console.log(x += 3);
console.log(x -= 3);
console.log(x /= 3);
console.log(x *= 3);
console.log(x %= 3);
// o/p= 8 11 8 2.66666666665 8 2 


// c.let count = 5;
// Use count++ and log value before and after.
// Repeat for count–.
let count = 5;
console.log(count++);
console.log(count);
console.log(count--);
console.log(count);
// o/p= 5 6 6 5


// d.Compare two values: 5 == “5” and 5 === “5”.
// Observe difference.
let m = (5 == "5")
console.log(m); // true
let n = (5 === "5")
console.log(n); //false


// e.Check if 10 is greater than 5, less than 20, and equal to 10.
// 10 > 5 --> true
// 10 < 20 --> true
// 10 === 10 --> true


// f.Try logical AND and OR:
// true && false --> false
// true || false --> true
// !(true) --> false


// g.Predict the result of:
// (5 > 3 && 10 > 8), -- > true
// (5 > 3 || 10 < 8) --> true

// h.Bitwise (light intro):
// Evaluate 5 & 1 and 5 | 1.
// Write result and your observation (no deep explanation needed now).
// result --> 5 & 1 = 1 , 5 | 1 = 5
// observation --: > 
// Bit by bit compare karte hain — dono bit 1 honi chahiye tabhi result 1 aata hai:
//   101
// & 001
// ------
//   001  → 1 (in decimal)
// Bit by bit compare — agar koi bhi ek bit 1 hai to result 1 aata hai:
//   101
// | 001
// ------
//   101  → 5 (in decimal)


// 2.Variable Hoisting in JavaScript
// a.Predict output of:
// console.log(a);
// var a = 10
// o/p= undefined


// b.Predict output of:
// console.log(b);
// let b = 10
// o/p= Uncaught SyntaxError: Identifier 'b' has already been declared
// becouse of tdz


// c. Predict output of:
test()
function test() { console.log("Hello") }
// Output → Hello
// Reason → Function declarations are fully hoisted in JavaScript.


// d.Try writing a function expression before initialization and call it:
// hello()
// var hello = function() { console.log(“Hi”) }
// Write what happened and why.
// Output → TypeError: hello is not a function
// Reason → Function expression is not hoisted with its definition, only variable name is.

// e.Write one sentence:
// What gets hoisted?
// ans = Function declarations and variable declarations (names) get hoisted.
// What does not get hoisted fully?
// ans = Function expressions and variable initializations (values) are not hoisted fully — sirf unka name hoist hota hai, value nahi.