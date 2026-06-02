const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

const spinner = document.getElementById("spinner");
const listEl  = document.getElementById("eventList");

function showSpinner() { spinner.style.display = "block"; listEl.innerHTML = ""; }
function hideSpinner() { spinner.style.display = "none"; }

function renderPosts(posts) {
  listEl.innerHTML = "";
  posts.forEach(function(post) {
    listEl.innerHTML += `
      <div class="eventCard">
        <strong>${post.title}</strong>
        <p>${post.body.substring(0, 80)}…</p>
      </div>
    `;
  });
}

// Using .then() and .catch()
function loadWithPromise() {
  showSpinner();
  fetch(API_URL)
    .then(function(response) {
      if (!response.ok) throw new Error("Network error");
      return response.json();
    })
    .then(function(data) {
      hideSpinner();
      renderPosts(data);
    })
    .catch(function(err) {
      hideSpinner();
      listEl.innerHTML = `<p style="color:red;">❌ Error: ${err.message}</p>`;
    });
}

// Using async/await
async function loadWithAsync() {
  showSpinner();
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Network error");
    const data = await response.json();
    hideSpinner();
    renderPosts(data);
  } catch (err) {
    hideSpinner();
    listEl.innerHTML = `<p style="color:red;">❌ Error: ${err.message}</p>`;
  }
}