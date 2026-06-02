document.getElementById("regForm").addEventListener("submit", function(event) {
  // Prevent default form submission
  event.preventDefault();

  // Access form elements
  const form  = event.target;
  const name  = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const evt   = form.elements["event"].value;

  // Clear previous errors
  document.getElementById("nameErr").textContent  = "";
  document.getElementById("emailErr").textContent = "";
  document.getElementById("eventErr").textContent = "";
  document.getElementById("name").classList.remove("error");
  document.getElementById("email").classList.remove("error");
  document.getElementById("event").classList.remove("error");

  let valid = true;

  // Validate name
  if (!name) {
    document.getElementById("nameErr").textContent = "⚠️ Name is required.";
    document.getElementById("name").classList.add("error");
    valid = false;
  }

  // Validate email
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailErr").textContent = "⚠️ Valid email is required.";
    document.getElementById("email").classList.add("error");
    valid = false;
  }

  // Validate event selection
  if (!evt) {
    document.getElementById("eventErr").textContent = "⚠️ Please select an event.";
    document.getElementById("event").classList.add("error");
    valid = false;
  }

  // Show success
  if (valid) {
    document.getElementById("successMsg").textContent =
      `✅ Thank you, ${name}! Registered for ${evt}.`;
    form.reset();
  }
});