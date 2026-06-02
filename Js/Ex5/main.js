// Event constructor
function Event(name, category, date, seats) {
  this.name     = name;
  this.category = category;
  this.date     = date;
  this.seats    = seats;
}

// Prototype method
Event.prototype.checkAvailability = function() {
  if (this.seats > 0) {
    return `✅ ${this.name} has ${this.seats} seats available.`;
  } else {
    return `❌ ${this.name} is fully booked.`;
  }
};

// Create event objects
const e1 = new Event("Garden Day",  "Nature", "14 Jun 2025", 5);
const e2 = new Event("Art Square",  "Art",    "22 Jun 2025", 0);
const e3 = new Event("Fun Run",     "Sports", "5 Jul 2025",  20);

// Object.entries()
const output = document.getElementById("output");

[e1, e2, e3].forEach(function(event) {
  let details = "";
  Object.entries(event).forEach(function([key, value]) {
    details += `<li><strong>${key}:</strong> ${value}</li>`;
  });

  output.innerHTML += `
    <div style="border:1px solid #ccc; padding:12px; margin:10px 0; border-radius:6px;">
      <ul>${details}</ul>
      <p>${event.checkAvailability()}</p>
    </div>
  `;
});