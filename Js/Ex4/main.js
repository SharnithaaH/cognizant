let events = [];

// addEvent function
function addEvent(name, category, seats) {
  events.push({ name, category, seats });
}

// registerUser function
function registerUser(eventName) {
  const event = events.find(e => e.name === eventName);
  if (event && event.seats > 0) {
    event.seats--;
    return `✅ Registered for ${eventName}`;
  }
  return `❌ Cannot register for ${eventName}`;
}

// filterEventsByCategory – higher-order function with callback
function filterEventsByCategory(category, callback) {
  const filtered = events.filter(e => e.category === category);
  return callback(filtered);
}

// Closure – tracks total registrations per category
function registrationTracker(category) {
  let count = 0;
  return function() {
    count++;
    return `${category} total registrations: ${count}`;
  };
}

// Setup
addEvent("Garden Day",  "Nature", 5);
addEvent("Art Square",  "Art",    8);
addEvent("Fun Run",     "Sports", 20);
addEvent("Music Night", "Music",  15);
addEvent("Jazz Nite",   "Music",  10);

// Use closure
const trackMusic = registrationTracker("Music");
console.log(trackMusic()); // Music total registrations: 1
console.log(trackMusic()); // Music total registrations: 2

// Filter with callback
const musicEvents = filterEventsByCategory("Music", function(list) {
  return list.map(e => e.name);
});

// Display
const output = document.getElementById("output");
output.innerHTML = `
  <p><strong>Music Events:</strong> ${musicEvents.join(", ")}</p>
  <p>${registerUser("Garden Day")}</p>
  <p>${registerUser("Art Square")}</p>
`;

document.getElementById("stats").textContent = trackMusic();