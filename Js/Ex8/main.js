const events = [
  { id: 1, name: "Garden Day",  category: "Nature", seats: 5  },
  { id: 2, name: "Art Square",  category: "Art",    seats: 8  },
  { id: 3, name: "Fun Run",     category: "Sports", seats: 20 },
  { id: 4, name: "Music Night", category: "Music",  seats: 15 },
  { id: 5, name: "Jazz Nite",   category: "Music",  seats: 10 },
];

function renderEvents(list) {
  const el = document.getElementById("eventList");
  el.innerHTML = "";
  if (list.length === 0) {
    el.innerHTML = "<p>No events found.</p>";
    return;
  }
  list.forEach(function(event) {
    el.innerHTML += `
      <div class="eventCard">
        <strong>${event.name}</strong> – ${event.category}
        <span style="float:right;">${event.seats} seats</span>
        <br/>
        <!-- onclick: register button -->
        <button onclick="registerEvent(${event.id})">Register</button>
      </div>
    `;
  });
}

// onclick: register
function registerEvent(id) {
  const event = events.find(e => e.id === id);
  if (event.seats > 0) {
    event.seats--;
    alert(`✅ Registered for ${event.name}! Seats left: ${event.seats}`);
    renderEvents(events);
  } else {
    alert(`❌ ${event.name} is full.`);
  }
}

// onchange: filter by category
function filterByCategory() {
  const val = document.getElementById("categoryFilter").value;
  const filtered = val === "all" ? events : events.filter(e => e.category === val);
  renderEvents(filtered);
}

// keydown: search by name
document.getElementById("searchInput").addEventListener("keydown", function(e) {
  const query = e.target.value.toLowerCase();
  const filtered = events.filter(ev => ev.name.toLowerCase().includes(query));
  renderEvents(filtered);
});

// Initial render
renderEvents(events);