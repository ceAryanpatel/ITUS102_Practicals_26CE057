var form = document.getElementById("patientForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var mobile = document.getElementById("mobile").value.trim();
    var dob = document.getElementById("dob").value;
    var gender = document.getElementById("gender").value;
    var password = document.getElementById("password").value;
    var confirmPassword = document.getElementById("confirmPassword").value;
    var agree = document.getElementById("agree").checked;
    var message = document.getElementById("formMessage");

    // Regular expressions for basic input checking
    var namePattern = /^[A-Za-z ]{2,40}$/;
    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;
    var mobilePattern = /^[0-9]{10}$/;

    if (!namePattern.test(name)) {
        message.style.color = "red";
        message.innerText = "Enter a valid name using letters only.";
    } else if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.innerText = "Enter a valid email address.";
    } else if (!mobilePattern.test(mobile)) {
        message.style.color = "red";
        message.innerText = "Mobile number must contain 10 digits.";
    } else if (dob == "" || gender == "") {
        message.style.color = "red";
        message.innerText = "Please select date of birth and gender.";
    } else if (password.length < 8) {
        message.style.color = "red";
        message.innerText = "Password must have at least 8 characters.";
    } else if (password != confirmPassword) {
        message.style.color = "red";
        message.innerText = "Passwords do not match.";
    } else if (!agree) {
        message.style.color = "red";
        message.innerText = "Please accept the declaration.";
    } else {
        message.style.color = "green";
        message.innerText = "Registration form is valid!";
        form.reset();
    }
});