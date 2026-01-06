let totalMarks = prompt("Enter Total Marks");
let obtainedMarks = prompt("Enter Obtained Marks");

let totalMarksNum = Number(totalMarks);
let obtainedMarksNum = Number(obtainedMarks);

let percentage = (obtainedMarksNum / totalMarksNum) * 100;

alert("Percentage: " + percentage + "%");

if (percentage >= 80) {
    alert("A+ Grade");
} else if (percentage >= 70) {
    alert("A Grade");
} else if (percentage >= 60) {
    alert("B Grade");
} else if (percentage >= 50) {
    alert("C Grade");
} else {
    alert("Failed");
}