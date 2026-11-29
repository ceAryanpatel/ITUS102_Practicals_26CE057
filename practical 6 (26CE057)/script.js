// Callback example
function showMessage(message, callback) {
    document.getElementById("offer").innerText = message;
    callback();
}

function offerReady() {
    console.log("Offer message is ready.");
}

// setTimeout runs one time after 2 seconds
setTimeout(function() {
    showMessage("Special offer: Save 10% on selected trips!", offerReady);
}, 2000);

// setInterval updates a small message every 10 seconds
var offerNumber = 0;
var offers = [
    "Special offer: Save 10% on selected trips!",
    "Plan early and enjoy a better holiday.",
    "Weekend trips are waiting for you!"
];
setInterval(function() {
    document.getElementById("offer").innerText = offers[offerNumber];
    offerNumber++;
    if (offerNumber >= offers.length) {
        offerNumber = 0;
    }
}, 10000);

// Fetch local JSON data
function loadPackages() {
    var loading = document.getElementById("loading");
    var packageList = document.getElementById("packageList");
    loading.innerText = "Loading packages...";
    packageList.innerHTML = "";

    fetch("data/packages.json")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Could not load package data.");
            }
            return response.json();
        })
        .then(function(packages) {
            loading.innerText = "Packages loaded successfully.";
            packages.forEach(function(item) {
                var card = document.createElement("div");
                card.className = "card";
                card.innerHTML = "<h3>" + item.name + "</h3><p>" +
                    item.description + "</p><strong>₹" + item.price + "</strong>";
                packageList.appendChild(card);
            });
        })
        .catch(function(error) {
            loading.innerText = "Error: " + error.message;
        });
}

// Save and read Local Storage and Session Storage
function loadPreferences() {
    var savedDestination = localStorage.getItem("destination");
    var savedTheme = localStorage.getItem("theme");

    if (savedDestination) {
        document.getElementById("destination").value = savedDestination;
    }
    if (savedTheme) {
        document.getElementById("theme").value = savedTheme;
        applyTheme(savedTheme);
    }

    var visits = sessionStorage.getItem("visitCount");
    if (visits == null) {
        visits = 1;
    } else {
        visits = Number(visits) + 1;
    }
    sessionStorage.setItem("visitCount", visits);
    document.getElementById("sessionMessage").innerText =
        "Page visits in this browser session: " + visits;
}

function applyTheme(theme) {
    if (theme == "dark") {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
}

document.getElementById("saveButton").addEventListener("click", function() {
    var destination = document.getElementById("destination").value;
    var theme = document.getElementById("theme").value;

    localStorage.setItem("destination", destination);
    localStorage.setItem("theme", theme);
    applyTheme(theme);
    document.getElementById("savedMessage").innerText = "Preferences saved!";
});

document.getElementById("reloadButton").addEventListener("click", loadPackages);

loadPreferences();
loadPackages();