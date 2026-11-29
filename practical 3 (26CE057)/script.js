// var, let and const examples
var bankName = "Secure Bank";
let customerAge = 20;
const minimumIncome = 15000;

function checkLoan() {
    var income = Number(document.getElementById("income").value);
    var emi = Number(document.getElementById("emi").value);
    var result = document.getElementById("loanResult");

    if (income <= 0 || emi < 0) {
        result.innerText = "Please enter valid values.";
    } else if (income >= minimumIncome) {
        // Nested if example
        if (emi < income * 0.5) {
            result.innerText = "You may be eligible for a loan.";
        } else {
            result.innerText = "Your EMI is too high compared to income.";
        }
    } else {
        result.innerText = "Your income is below the basic limit.";
    }
}

function calculateEMI() {
    var amount = Number(document.getElementById("amount").value);
    var rate = Number(document.getElementById("rate").value);
    var years = Number(document.getElementById("time").value);
    var months = years * 12;
    var monthlyRate = rate / 12 / 100;
    var emi;

    if (amount <= 0 || years <= 0 || rate < 0) {
        document.getElementById("emiResult").innerText = "Enter valid loan details.";
        return;
    }

    if (monthlyRate == 0) {
        emi = amount / months;
    } else {
        emi = amount * monthlyRate * Math.pow(1 + monthlyRate, months) /
              (Math.pow(1 + monthlyRate, months) - 1);
    }

    document.getElementById("emiResult").innerText =
        "Your estimated monthly EMI is ₹" + emi.toFixed(2);
}

function showTable() {
    var principal = 10000;
    var rate = 5;
    var output = "<table><tr><th>Years</th><th>Simple Interest</th></tr>";

    // for loop example
    for (var i = 1; i <= 5; i++) {
        var interest = (principal * rate * i) / 100;
        output += "<tr><td>" + i + "</td><td>₹" + interest.toFixed(2) + "</td></tr>";
    }
    output += "</table>";

    // while loop example: count from 1 to 3
    var count = 1;
    output += "<p>While loop count: ";
    while (count <= 3) {
        output += count + " ";
        count++;
    }
    output += "</p>";

    // do-while loop example
    var number = 1;
    output += "<p>Do-while count: ";
    do {
        output += number + " ";
        number++;
    } while (number <= 3);
    output += "</p>";

    document.getElementById("tableResult").innerHTML = output;
}

// switch statement example
function showService() {
    var service = document.getElementById("service").value;
    var result = "";

    switch (service) {
        case "balance":
            result = "Your sample account balance is ₹25,000.";
            break;
        case "deposit":
            result = "You selected the deposit service.";
            break;
        case "withdraw":
            result = "You selected the withdrawal service.";
            break;
        default:
            result = "Please select a service.";
    }
    document.getElementById("serviceResult").innerText = result;
}