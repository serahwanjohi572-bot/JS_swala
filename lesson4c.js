// Self-calling functions
// The function runs immediately
// Anything inside the functions remains local without polluting the environment
// doesn't have a name thus its under anonymous functions
// Example 1
(function(){
    console.log("This is an immediately involved function.")
})(); // shows that this is the end of the function

// create a self-calling anonymous function to add 2 numbers
(function(){
let x = 32
let y = 56
console.log(x + y)
console.log(typeof(x)) // used when one wants to check the type of data type that is used
})();
// X and Y are only inside an IIFE.
// Outside the function, X doesn't exist  (only available on local environment)


