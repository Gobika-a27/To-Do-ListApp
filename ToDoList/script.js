// --- AUTH LOGIC ---
function showSignup() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("signup-form").style.display = "block";
}

function showLogin() {
  document.getElementById("signup-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

function signup() {
  const username = document.getElementById("signup-username").value;
  const password = document.getElementById("signup-password").value;
  if (!username || !password) {
    alert("Please fill all fields!");
    return;
  }
  localStorage.setItem("user_" + username, password);
  alert("Signup successful! Please login.");
  showLogin();
}

function login() {
  const username = document.getElementById("login-username").value;
  const password = document.getElementById("login-password").value;
  const storedPassword = localStorage.getItem("user_" + username);

  if (storedPassword && storedPassword === password) {
    localStorage.setItem("currentUser", username);
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials!");
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// --- TODO LIST LOGIC ---
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  const title = document.getElementById("task-title").value;
  const date = document.getElementById("task-date").value;
  if (!title || !date) {
    alert("Please enter task and date!");
    return;
  }
  tasks.push({ title, date, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  document.getElementById("task-title").value = "";
  document.getElementById("task-date").value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function filterTasks(filter) {
  renderTasks(filter);
}

function renderTasks(filter = "all") {
  const list = document.getElementById("task-list");
  if (!list) return; // avoid errors on login page
  list.innerHTML = "";
  let filtered = tasks;
  if (filter === "pending") filtered = tasks.filter(t => !t.completed);
  if (filter === "completed") filtered = tasks.filter(t => t.completed);

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.title} (Due: ${task.date})
      </span>
      <div>
        <button onclick="toggleTask(${index})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });

  updateProgress();
}

function updateProgress() {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const progress = document.getElementById("progress");
  if (progress) {
    progress.textContent = `Progress: ${completed} / ${total} tasks completed`;
  }
}

// Initial render if on dashboard
renderTasks();
