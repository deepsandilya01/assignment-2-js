// Using logical operators in condition:
// If age > 18 and country == “India” → log “Eligible for Vote”
// Else → “Not Eligible”
let age = parseInt(prompt("Enter your age:"));
let country = prompt("Enter your country:").toLowerCase();

if (age >= 18 && country === "india") {
  console.log("Eligible for Vote");
} 

else {
  console.log("Not Eligible");
}

