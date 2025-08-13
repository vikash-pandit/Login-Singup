// Hardcoded admin credentials
const adminUser = "admin";
const adminPass = "1234";

// Signup function
function signup() {
  const username = document.getElementById("signupUsername").value;
  const password = document.getElementById("signupPassword").value;

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("Signup successful! Please login.");
  window.location.href = "index.html";
}

// Login function
function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  // Check admin
  if (username === adminUser && password === adminPass) {
    alert("Welcome Admin!");
    localStorage.setItem("loggedIn", "admin");
    window.location.href = "admin.html";
    return;
  }

  // Check normal user
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.username === username && user.password === password) {
    alert("Login successful!");
  } else {
    alert("Invalid credentials");
  }
}

// Logout function
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}
