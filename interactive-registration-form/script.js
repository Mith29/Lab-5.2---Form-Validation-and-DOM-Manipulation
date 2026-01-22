// Creating elements ------
const form = document.getElementById("registrationForm");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// Loading saved username from local storage---
window.addEventListener("DOMContentLoaded", () => {
  const savedUsername = localStorage.getItem("username");
  if (savedUsername) {
    usernameInput.value = savedUsername;
  }
});

// Username validation function----
function validateUsername() {
  if (usernameInput.validity.valueMissing) {
    usernameInput.setCustomValidity("Username is required");
  } else {
    usernameInput.setCustomValidity("");
  }
  usernameError.textContent = usernameInput.validationMessage;
}
// Email id validation function-----
function validateEmail() {
  if (emailInput.validity.valueMissing) {
    emailInput.setCustomValidity("Email is required");
  } else if (emailInput.validity.typeMismatch) {
    emailInput.setCustomValidity("Please enter a valid email address");
  } else {
    emailInput.setCustomValidity("");
  }
  emailError.textContent = emailInput.validationMessage;
}
//Password validation function-------
function validatePassword() {
  const value = passwordInput.value;
  const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  if (passwordInput.validity.valueMissing) {
    passwordInput.setCustomValidity("Password is required");
  } else if (!pattern.test(value)) {
    passwordInput.setCustomValidity(
      "Password must be at least 8 characters and include uppercase, lowercase, and a number"
    );
  } else {
    passwordInput.setCustomValidity("");
  }

  passwordError.textContent = passwordInput.validationMessage;
}
//Confirm password validation function----
function validateConfirmPassword() {
  if (confirmPasswordInput.value !== passwordInput.value) {
    confirmPasswordInput.setCustomValidity("Passwords do not match");
  } else {
    confirmPasswordInput.setCustomValidity("");
  }

  confirmPasswordError.textContent =
    confirmPasswordInput.validationMessage;
}

//creating event listener for each input field------
usernameInput.addEventListener("blur", validateUsername);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("input", validateConfirmPassword);

// creating event;listener for the form----
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Run all validation functions-----
  validateUsername();
  validateEmail();
  validatePassword();
  validateConfirmPassword();

  // Final validity check-------
  if (form.checkValidity()) {
    alert("Registration successful!");

    // Save username to localStorage-----
    localStorage.setItem("username", usernameInput.value);

    // reset form---------
    form.reset();
  } else {
    // Focus first invalid field---------
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) {
      firstInvalid.focus();
    }
  }
   
});