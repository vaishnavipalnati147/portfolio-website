// Variables
let studentName = "Palnati Vaishnavi";

// Array
let skills = [
    "Java",
    "C",
    "Python",
    "HTML",
    "CSS",
    "JavaScript"
];

// Loop
for(let i = 0; i < skills.length; i++){
    console.log(skills[i]);
}

// Function + DOM Manipulation
function toggleTheme(){
    document.body.classList.toggle("dark");
}

// Event Handling + Form Validation
document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    // Email Format Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name.length < 3){
        alert("Name should contain at least 3 characters.");
        return;
    }

    if(!emailPattern.test(email)){
        alert("Please enter a valid email address.");
        return;
    }

    alert("Form submitted successfully!");

    this.reset();
});