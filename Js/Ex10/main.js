// const and let
const portalName = "CivicPulse";
let totalEvents  = 0;

// Default parameters
function createEvent(name, category = "General", seats = 10) {
  totalEvents++;
  return { name, category, seats };
}

// Destructuring
const event1 = createEvent("Garden Day", "Nature", 5);
const { name, category, seats } = event1;
console.log(`Name: ${name}, Category: ${category}, Seats: ${seats}`);

// Spread operator – clone before filtering
const events = [
  createEvent("Garden Day",  "Nature", 5),
  createEvent("Art Square",  "Art",    8),
  createEvent("Fun Run",     "Sports", 20),
  createEvent("Music Night", "Music",  15),
];

const eventsCopy = [...events]; // spread to clone
const sportsOnly = eventsCopy.filter(e => e.category === "Sports");

// Arrow functions
const formatCard = e => `🎫 ${e.name} (${e.category}) – ${e.seats} seats`;

// Display
const output = document.getElementById("output");

output.innerHTML += `<h2>All Events</h2>`;
events.forEach(e => {
  output.innerHTML += `<p>${formatCard(e)}</p>`;
});

output.innerHTML += `<h2>Sports Events Only</h2>`;
sportsOnly.forEach(e => {
  output.innerHTML += `<p>${formatCard(e)}</p>`;
});

output.innerHTML += `<p><strong>Total events created: ${totalEvents}</strong></p>`;