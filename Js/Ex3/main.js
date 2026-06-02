const events = [
  { name: "Garden Day",  date: "2025-06-14", seats: 5,  past: false },
  { name: "Art Square",  date: "2025-06-22", seats: 0,  past: false },
  { name: "Fun Run",     date: "2024-01-10", seats: 20, past: true  },
  { name: "Food Fest",   date: "2025-07-12", seats: 8,  past: false },
  { name: "Music Night", date: "2025-07-20", seats: 0,  past: false },
];

const listEl = document.getElementById("eventList");
const msgEl  = document.getElementById("message");

// forEach loop + if-else to show only valid events
events.forEach(function(event) {
  if (event.past) {
    // Skip past events
    return;
  }

  if (event.seats === 0) {
    // Show full events as disabled
    listEl.innerHTML += `<p style="color:gray;">❌ ${event.name} – Full</p>`;
  } else {
    listEl.innerHTML += `
      <p>
        ✅ ${event.name} – ${event.seats} seats left
        <button onclick="register('${event.name}')">Register</button>
      </p>
    `;
  }
});

// try-catch for registration logic
function register(name) {
  try {
    const event = events.find(e => e.name === name);

    if (!event) throw new Error("Event not found.");
    if (event.seats <= 0) throw new Error("No seats available.");

    event.seats--;
    msgEl.textContent = `✅ Registered for ${name}! Seats left: ${event.seats}`;
    msgEl.style.color = "green";

  } catch (err) {
    msgEl.textContent = `❌ Error: ${err.message}`;
    msgEl.style.color = "red";
  }
}