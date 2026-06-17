/* ==========================================
   Portfolio JavaScript
   Palnati Vaishnavi
========================================== */


/* ===== VARIABLES ===== */

let studentName = "Palnati Vaishnavi";

let role = "Full Stack Developer";


/* ===== SKILLS ARRAY ===== */

let skills = [
    "Java",
    "C",
    "Python",
    "HTML",
    "CSS",
    "JavaScript",
    "AWS EC2",
    "AWS S3"
];


/* ===== CONSOLE OUTPUT ===== */

console.log("Welcome to " + studentName + "'s Portfolio");

console.log("Role: " + role);

console.log("Skills:");

skills.forEach(function(skill){
    console.log("- " + skill);
});


/* ===== DARK MODE ===== */

function toggleTheme(){

    document.body.classList.toggle("dark");

    let currentTheme =
        document.body.classList.contains("dark")
        ? "Dark"
        : "Light";

    console.log(currentTheme + " Mode Enabled");
}


/* ===== CONTACT FORM ===== */

document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function(event){

        event.preventDefault();


        /* Get Values */

        let name =
            document.getElementById("name").value.trim();

        let email =
            document.getElementById("email").value.trim();

        let subject =
            document.getElementById("subject").value.trim();

        let message =
            document.getElementById("message").value.trim();


        /* Validation */

        if(name.length < 3){

            alert(
                "Name should contain at least 3 characters."
            );

            return;
        }


        let emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if(!emailPattern.test(email)){

            alert(
                "Please enter a valid email address."
            );

            return;
        }


        if(subject.length < 3){

            alert(
                "Subject should contain at least 3 characters."
            );

            return;
        }


        if(message.length < 10){

            alert(
                "Message should contain at least 10 characters."
            );

            return;
        }


        /* Success */

        alert(
            "Thank you! Your message has been submitted successfully."
        );


        console.log("Contact Form Submitted");

        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Subject:", subject);
        console.log("Message:", message);


        /* Reset Form */

        form.reset();

    });

});


/* ===== FOOTER YEAR ===== */

document.addEventListener("DOMContentLoaded", function(){

    const footer =
        document.querySelector("footer p");

    if(footer){

        const year = new Date().getFullYear();

        footer.innerHTML =
            `© ${year} Palnati Vaishnavi. All Rights Reserved.`;

    }

});


/* ===== WELCOME MESSAGE ===== */

window.onload = function(){

    console.log(
        "Portfolio Loaded Successfully!"
    );

};