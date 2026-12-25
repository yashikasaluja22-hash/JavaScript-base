//VARIABLES IN JAVASCRIPT

//Variables are used to store data values. 
// In JavaScript, we use the var, let, and const keywords to declare variables.

let firstname = "yashika";
let age = 20;
let isStudent = true;

console.log("Hello", firstname);
console.log("I am ",age, " years old.");
console.log(isStudent);


//here u can add something to the HTML file using JavaScript through Id
document.getElementById("p1").innerHTML = "Hello, I am " + firstname;
document.getElementById("p2").innerHTML = "I am " + age + " years old.";

//USING ARITHEMETIC OPERATORS IN JAVASCRIPT

let num1 = 10;
let num2 = 5;

console.log("Addtion: ", num1 + num2);
console.log("Subtraction: ", num1 - num2);
console.log("Multiplication: ", num1 * num2);
console.log("Division: ", num1 / num2);
console.log("Modulus: ", num1 % num2);

let students = 3;
// students += 1;
// students -= 1;
// students *= 2;
// students /= 2;
// students %= 2;


// SOLVE BELOW PROBLEM IN BELOW ORDER CAREFULLY::
/* operator precedence in JavaScript is the order in which operations are performed in an expression.
1. Parentheses ()
2. Exponents **
3. Multiplication *, Division /, and Modulus % 
4. Addition + and Subtraction - 
*/

let result = 1 + 2 * (3 + 4) - 5;
console.log("Result: ", result);