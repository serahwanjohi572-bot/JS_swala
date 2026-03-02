// functions with parameters--- usually accepts arguments
function greet(name){
    console.log("Hola " +name)
}// call the function using the function name
greet( "Rubby") // it accepts arguments
greet("Rhizzy")
greet("Denzel")

// write a js function thtas accepting county_name as a parameter and log a message my county is + county_name
function mycounty(county_name){
    console.log("My county is " +county_name)
}
// call the function
mycounty("Nairobi")
mycounty("Kiambu")
mycounty("Nakuru")

// create a function called add which is accepting num1 and num2 as parameters to find the sum of 2 numbers
function add(num1,num2){
    let answer= num1 + num2
    console.log(`The answer is; ${answer}`)
}
// call the function with arguments
add(10,20)
add(56,78)
add(57,53)