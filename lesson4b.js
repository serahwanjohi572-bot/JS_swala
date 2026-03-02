// Anonymous functions -- does not have a name. Its usually assigned to a variable and passed as an argument or used immediately 
// Exapmle 1
const greet = function(){
    console.log("Welcome to the world of greatness")
}
// call the function using the variable name which is greet
greet()

// create an anonymous function with parameters!! to check the difference of 2 numbers
const difference = function(num1,num2){
    let answer= num1 - num2
    console.log(`The difference of the two numbers is; ${answer}`)
}
difference(30,23)
// anonymous function with parameters to check the product of two  numbers
const product= function(num1, num2){
    let answer= num1 * num2
    console.log(`The product of the 2 numbers is; ${answer}`)
}
product(18,4)