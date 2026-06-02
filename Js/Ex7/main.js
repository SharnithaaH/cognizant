const events = [
  { id: 1, name: "Garden Day",  category: "Nature", seats: 5  },
  { id: 2, name: "Art Square",  category: "Art",    seats: 8  },
  { id: 3, name: "Fun Run",     category: "Sports", seats: 20 },
  { id: 4, name: "Music Night", category: "Music",  seats: 15 },
];

const container = document.querySelector("#eventContainer");

// Create and append event cards
events.forEach(function(event) {
  // createElement
  const card = document.createElement("div");
  card.className = "eventCard";
  card.id = "event-" + event.id;

  card.innerHTML = `
    <h3>${event.name}</h3>
    <p>Category: ${event.category}</p>
    <p id="seats-${event.id}">Seats: ${event.seats}</p>
    <button class="btn-reg" onclick="register(${event.id})">Register</button>
    <button class="btn-can" onclick="cancel(${event.id})">Cancel</button>
  `;

  container.appendChild(card);
});

// Register – update UI
function register(id) {
  const event   = events.find(e => e.id === id);
  const card    = document.querySelector("#event-" + id);
  const seatsEl = document.querySelector("#seats-" + id);

  if (event.seats > 0) {
    event.seats--;
    seatsEl.textContent = "Seats: " + event.seats;
    card.classList.add("registered");
    card.classList.remove("cancelled");
  } else {
    alert("No seats available for " + event.name);
  }
}

// Cancel – update UI
function cancel(id) {
  const event   = events.find(e => e.id === id);
  const card    = document.querySelector("#event-" + id);
  const seatsEl = document.querySelector("#seats-" + id);

  event.seats++;
  seatsEl.textContent = "Seats: " + event.seats;
  card.classList.add("cancelled");
  card.classList.remove("registered");
}