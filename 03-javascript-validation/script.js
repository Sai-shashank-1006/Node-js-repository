function showMessage(id, message, success) {
  const el = document.getElementById(id);
  el.textContent = message;
  el.style.color = success ? "#1b5e20" : "#c62828";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateRegister() {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;

  if (!name || !email || !password || !confirm) {
    showMessage("registerError", "All fields are required.", false);
    return false;
  }

  if (!isValidEmail(email)) {
    showMessage("registerError", "Invalid email format.", false);
    return false;
  }

  if (password.length < 6) {
    showMessage("registerError", "Password must contain at least 6 characters.", false);
    return false;
  }

  if (password !== confirm) {
    showMessage("registerError", "Passwords do not match.", false);
    return false;
  }

  showMessage("registerError", "Registration successful.", true);
  return false;
}

function validateLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    showMessage("loginError", "Both fields are required.", false);
    return false;
  }

  if (!isValidEmail(email)) {
    showMessage("loginError", "Invalid email format.", false);
    return false;
  }

  if (password.length < 6) {
    showMessage("loginError", "Password must contain at least 6 characters.", false);
    return false;
  }

  showMessage("loginError", "Login successful.", true);
  return false;
}
