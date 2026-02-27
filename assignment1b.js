let grossincome = 5999;
if (grossincome < 5999) {
    console.log("monthly contribution = 150");
} else if (grossincome >= 6000 && grossincome <= 7999) {
    console.log("monthly contribution = 300")
} else if (grossincome >= 8000 && grossincome<= 11999) {
    console.log("monthly contribution = 400")
} else if (grossincome>= 12000 && grossincome <= 14999) {
    console.log("monthly contributions = 500")
} else if (grossincome >= 15000 && grossincome <= 19999) {
    console.log("monthly contribution = 600")
} else if (grossincome >= 20000 && grossincome <= 24999) {
    console.log('monthly contribution = 750')
} else if (grossincome >=25000 && grossincome <= 29999) {
    console.log("monthly contribution = 850")
} else if (grossincome>=30000 && grossincome <= 49999) {
    console.log("monthly contribution = 1000")
} else if (grossincome >= 50000 && grossincome <= 99999) {
    console.log("monthly contribution = 1500")
} else {
    console.log("monthly contribution = 2000")
}