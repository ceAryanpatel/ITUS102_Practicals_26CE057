// Get elements using DOM methods
var productName = document.getElementById("productName");
var message = document.querySelector("#message");

document.getElementById("changeButton").addEventListener("click", function() {
    productName.innerText = "Smart Watch";
    message.innerText = "Product name was changed using JavaScript.";
});

document.getElementById("colorButton").addEventListener("click", function() {
    document.body.style.backgroundColor = "#e8f5e9";
});

document.getElementById("searchButton").addEventListener("click", function() {
    var searchText = document.getElementById("searchInput").value.toLowerCase();
    var result = document.getElementById("searchResult");

    if (searchText == "") {
        result.innerText = "Please type a product name.";
    } else if (searchText.includes("head")) {
        result.innerText = "Wireless Headphones are available.";
    } else if (searchText.includes("keyboard")) {
        result.innerText = "Keyboard is available.";
    } else {
        result.innerText = "Sorry, product not found.";
    }
});

// Create and append a new list item
document.getElementById("addButton").addEventListener("click", function() {
    var itemName = document.getElementById("newItem").value.trim();

    if (itemName == "") {
        alert("Please enter a product.");
        return;
    }

    var li = document.createElement("li");
    li.innerText = itemName + " ";

    var removeButton = document.createElement("button");
    removeButton.innerText = "Remove";
    removeButton.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(removeButton);
    document.getElementById("productList").appendChild(li);
    document.getElementById("newItem").value = "";
});

// Event delegation for the two starting buttons
document.querySelectorAll(".removeButton").forEach(function(button) {
    button.addEventListener("click", function() {
        this.parentElement.remove();
    });
});

// Mouse event example
productName.addEventListener("mouseover", function() {
    productName.style.color = "blue";
});
productName.addEventListener("mouseout", function() {
    productName.style.color = "#263244";
});

// Keyboard events: keydown and keyup
var searchBox = document.getElementById("searchInput");
searchBox.addEventListener("keydown", function() {
    document.getElementById("searchResult").innerText = "You are typing...";
});
searchBox.addEventListener("keyup", function() {
    console.log("Current search: " + searchBox.value);
});

// Double-click event
productName.addEventListener("dblclick", function() {
    productName.innerText = "Wireless Headphones";
});

// Change event example
searchBox.addEventListener("change", function() {
    message.innerText = "Search text changed.";
});
