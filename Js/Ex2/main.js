// const for fixed values
const eventName = "Community Garden Day";
const eventDate = "14 June 2025";

// let for changeable value
let seats = 10;

// Template literal
function displayInfo() {
  const output = document.getElementById("output");
  output.innerHTML = `
    <p><strong>Event:</strong> ${eventName}</p>
    <p><strong>Date:</strong> ${eventDate}</p>
    <p><strong>Seats Available:</strong> ${seats}</p>
  `;
}

// ++ operator
function registerSeat() {
  if (seats > 0) {
    seats--;
    displayInfo();
  } else {
    alert("No seats available!");
  }
}

// -- operator
function cancelSeat() {
  seats++;
  displayInfo();
}

// Show on load
displayInfo();