document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name  = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const event = document.getElementById("event").value;

  const statusEl = document.getElementById("status");
  statusEl.style.display = "block";
  statusEl.className     = "";
  statusEl.textContent   = "⏳ Submitting…";

  // POST using fetch() to mock API
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, event })
  })
  .then(function(response) {
    if (!response.ok) throw new Error("Server error");
    return response.json();
  })
  .then(function(data) {
    // setTimeout to simulate delayed response
    setTimeout(function() {
      statusEl.className   = "success";
      statusEl.textContent = `✅ Registration successful! ID: ${data.id} — ${name} registered for ${event}.`;
    }, 1500);
  })
  .catch(function(err) {
    setTimeout(function() {
      statusEl.className   = "failure";
      statusEl.textContent = `❌ Submission failed: ${err.message}`;
    }, 1500);
  });
});