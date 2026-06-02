const logEl = document.getElementById("log");

function addLog(msg) {
  logEl.textContent += "\n" + msg;
  console.log(msg);
}

document.getElementById("debugForm").addEventListener("submit", function(e) {
  e.preventDefault();

  logEl.textContent = "── Debug Log ──";

  // Step 1: Capture values
  const name  = document.getElementById("dbName").value.trim();
  const email = document.getElementById("dbEmail").value.trim();
  const event = document.getElementById("dbEvent").value;

  addLog(`Step 1 – Name: "${name}"`);
  addLog(`Step 1 – Email: "${email}"`);
  addLog(`Step 1 – Event: "${event}"`);

  // Step 2: Validate
  if (!name || !email || !event) {
    addLog("Step 2 – ❌ Validation failed: missing fields");
    console.warn("Validation failed", { name, email, event });
    return;
  }
  addLog("Step 2 – ✅ Validation passed");

  // Step 3: Build payload
  const payload = { name, email, event };
  addLog("Step 3 – Payload: " + JSON.stringify(payload));
  console.table(payload);

  // Step 4: Fetch POST
  addLog("Step 4 – Sending fetch POST…");
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
  .then(res => {
    addLog(`Step 5 – Response status: ${res.status}`);
    return res.json();
  })
  .then(data => {
    addLog(`Step 6 – ✅ Success! Response ID: ${data.id}`);
    console.log("Response data:", data);
  })
  .catch(err => {
    addLog(`Step 6 – ❌ Fetch error: ${err.message}`);
    console.error("Fetch error:", err);
  });
});