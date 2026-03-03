// Anonymous function-- quiz
const gradeStudent = function (mark1,mark2,mark3){
    let averagemark = (mark1+mark2+mark3)/3
    let answer = averagemark
    if (averagemark <= 0  || averagemark > 100){
        console.log(`Invalid`)
    }
    else if (averagemark >= 70){
        console.log(`A; ${answer}`)
    } 
    else if (averagemark >= 60 && averagemark < 70){
        console.log(`B; ${answer}`)
    }
    else if (averagemark >= 50 && averagemark < 60){
        console.log(`C; ${answer}`)
    }
    else{
        console.log(`Fail; ${answer}`)
    }
}
gradeStudent(65,72,58)