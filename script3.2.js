// Write a program:
// If marks >= 90 → “A grade”
// Else if marks >= 75 → “B grade”
// Else if marks >= 50 → “C grade”
// Else → “Fail”
let marks = prompt("Enter your marks: ");
if(91 <= marks && marks <= 100){
    console.log("A+");
}
else if(76 <= marks && marks <= 90){
    console.log("A");
}
else if(51 <= marks && marks <= 75){
    console.log("B");
}
else if(34 <= marks && marks <= 50){
    console.log("C");
}
else{
    console.log("Fail");
}