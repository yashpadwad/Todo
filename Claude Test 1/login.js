// Client-side checks for the login form. No backend yet, so submission is blocked after validation.
const form = document.getElementById("login-form");
const email = document.getElementById("login-email");
const password = document.getElementById("login-password");
const toggle = document.getElementById("toggle-password");

toggle.addEventListener("click", function () {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  toggle.textContent = show ? "Hide" : "Show";
  toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  toggle.setAttribute("aria-pressed", String(show));
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!email.value.trim()) {
    alert("Please enter your email.");
    email.focus();
    return;
  }
  if (password.value.length < 8) {
    alert("Password must be at least 8 characters.");
    password.focus();
    return;
  }
  alert("Logged in as " + email.value.trim());
});
