let events = [
  { name: "Garden Day",    category: "Nature", seats: 5  },
  { name: "Art Square",    category: "Art",    seats: 8  },
  { name: "Fun Run",       category: "Sports", seats: 20 },
  { name: "Music Night",   category: "Music",  seats: 15 },
];

// push() – add new event
events.push({ name: "Jazz Nite", category: "Music", seats: 10 });
events.push({ name: "Baking Workshop", category: "Food", seats: 12 });

// Display all events
const allEl = document.getElementById("allEvents");
allEl.innerHTML = "<h2>All Events</h2>";
events.forEach(e => {
  allEl.innerHTML += `<p>📌 ${e.name} (${e.category}) – ${e.seats} seats</p>`;
});

// filter() – only music events
const musicOnly = events.filter(e => e.category === "Music");
const musicEl = document.getElementById("musicEvents");
musicEl.innerHTML = "<h2>Music Events Only</h2>";
musicOnly.forEach(e => {
  musicEl.innerHTML += `<p>🎵 ${e.name} – ${e.seats} seats</p>`;
});

// map() – format as display cards
const formatted = events.map(e => `Workshop on ${e.name}`);
const cardEl = document.getElementById("formattedCards");
cardEl.innerHTML = "<h2>Formatted Cards</h2>";
formatted.forEach(card => {
  cardEl.innerHTML += `<p>🃏 ${card}</p>`;
});