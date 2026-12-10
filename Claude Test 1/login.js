// Client-side checks for the login form. No backend yet, so a valid submit
// only checks off the "Log in" task instead of sending the form.
const form = document.getElementById("login-form");
const email = document.getElementById("login-email");
const password = document.getElementById("login-password");
const toggle = document.getElementById("toggle-password");
const task = document.getElementById("task");
const status = document.getElementById("login-status");

toggle.addEventListener("click", function () {
  const show = password.type === "password";
  password.type = show ? "text" : "password";
  toggle.textContent = show ? "Hide" : "Show";
  toggle.setAttribute("aria-label", show ? "Hide password" : "Show password");
  toggle.setAttribute("aria-pressed", String(show));
});

function setError(input, message) {
  const error = document.getElementById(input.getAttribute("aria-describedby"));
  error.textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const emailValue = email.value.trim();

  if (!emailValue) {
    setError(email, "Enter your email address.");
  } else if (!email.validity.valid) {
    setError(email, "Enter an email address like name@example.com.");
  } else {
    setError(email, "");
  }

  setError(
    password,
    password.value.length < 8 ? "Password must be at least 8 characters." : "",
  );

  const firstInvalid = form.querySelector('[aria-invalid="true"]');
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  task.classList.add("done");
  status.textContent = "Logged in as " + emailValue + ".";
});
