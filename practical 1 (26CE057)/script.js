// Small JavaScript for the footer year
var year = new Date().getFullYear();
document.getElementById("year").innerText = year;

// Show a simple message when the form is submitted
var form = document.querySelector("form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for subscribing!");
});