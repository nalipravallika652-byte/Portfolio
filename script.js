const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let isValid = true;

    // Input Fields
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    // Error Fields
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");

    // Clear Previous Errors
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";

    // ---------------------------
    // Name Validation
    // ---------------------------

    if(name.value.trim() === ""){

        nameError.textContent = "Name cannot be empty";

        isValid = false;

    }

    // ---------------------------
    // Email Validation
    // ---------------------------

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.value.trim() === ""){

        emailError.textContent = "Email cannot be empty";

        isValid = false;

    }

    else if(!emailPattern.test(email.value)){

        emailError.textContent = "Enter a valid email";

        isValid = false;

    }

    // ---------------------------
    // Subject Validation
    // ---------------------------

    if(subject.value.trim().length < 5){

        subjectError.textContent = "Subject must contain at least 5 characters";

        isValid = false;

    }

    // ---------------------------
    // Message Validation
    // ---------------------------

    if(message.value.trim().length < 20){

        messageError.textContent = "Message must contain at least 20 characters";

        isValid = false;

    }

    // ---------------------------
    // Success
    // ---------------------------

    if(isValid){

        alert("Message Sent Successfully!");

        form.reset();

    }

});