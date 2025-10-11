let students = [
    {
        name: "Harsh",
        marks : {
            math : 78,
            science : 82,
            english : 69
        }
    },
    {
        name: "Ravi",
        marks : {
            math : 33,
            science : 79,
            english : 45
        }
    },
    {
        name: "Mohit",
        marks : {
            math : 76,
            science : 89,
            english : 69
        }
    }
];

function checkResult(student){
    //total marks

    let totalMarks = student.marks.math + student.marks.science + student.marks.english

    //total percentage
    let totalPercentage = totalMarks/3

    if(student.marks.math < 33 ||
        student.marks.science < 33 ||
        student.marks.english < 33){
        console.log(`Name: ${student.name}, Total Marks: ${totalMarks}, Percentage: ${totalPercentage.toFixed(2)}, Fail❌`)
    }
    else{
        console.log(`Name: ${student.name}, Total Marks: ${totalMarks}, Percentage: ${totalPercentage.toFixed(2)}, Pass✅`)
    }
}

students.forEach((student) => {
    checkResult(student)
})