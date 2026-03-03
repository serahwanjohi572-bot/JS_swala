// arrow function without parameters called showNumber stores number 4 inside the function ,, uses modulus (%) to check whether the number is even or odd,, prints even number if the number is even otherwise prints odd ,, calls the function to display the output.

const showNumber = ()=> {
    let number = 80;
    if (number % 2 == 0){
        console.log("even number")
    }
    else{
        console.log("odd number")
    }
}
showNumber()