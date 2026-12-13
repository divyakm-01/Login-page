
let count = 1;

// Get HTML elements
const nameInput = document.getElementById("name");
const passwordInput = document.getElementById("password");
const form = document.getElementById("loginForm");
const table = document.getElementById("tableBody");

// Event Listener
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let name = nameInput.value;
    let password = passwordInput.value;

    // Create a new table row
    let row = table.insertRow();

    // Add values into the row
    row.insertCell(0).textContent = count;
    row.insertCell(1).textContent = name;
    row.insertCell(2).textContent = password;

    count++;

    // Clear input fields
    form.reset();

});
