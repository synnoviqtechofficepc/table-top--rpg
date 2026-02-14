// ===== AUTHENTICATION FUNCTIONS =====

function showLoginModal() {
  showModal("loginModal");
}

function showRegisterModal() {
  showModal("registerModal");
}

function switchToRegister() {
  closeModal("loginModal");
  showModal("registerModal");
}

function switchToLogin() {
  closeModal("registerModal");
  showModal("loginModal");
}

function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const userType = document.querySelector(
    'input[name="userType"]:checked',
  ).value;

  // Validate inputs
  if (!email || !password) {
    showToast("Please fill in all fields", "error");
    return;
  }

  // Check if user exists
  const user = DB.users.getByEmail(email);

  if (!user) {
    showToast("No account found with this email", "error");
    return;
  }

  // Verify password (in production, use proper hashing!)
  if (user.password !== password) {
    showToast("Incorrect password", "error");
    return;
  }

  // Verify role
  if (user.role !== userType) {
    showToast(
      `This account is registered as a ${user.role === "gm" ? "Game Master" : "Player"}`,
      "error",
    );
    return;
  }

  // Login successful
  const userSession = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  };

  Storage.set("currentUser", userSession);

  showToast(`Welcome back, ${user.name}!`, "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
}

function handleRegister(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value;
  const role = document.querySelector(
    'input[name="registerType"]:checked',
  ).value;

  // Validate inputs
  if (!name || !email || !password) {
    showToast("Please fill in all fields", "error");
    return;
  }

  if (password.length < 6) {
    showToast("Password must be at least 6 characters", "error");
    return;
  }

  // Check if email already exists
  if (DB.users.getByEmail(email)) {
    showToast("An account with this email already exists", "error");
    return;
  }

  // Create new user
  const newUser = DB.users.create({
    name,
    email,
    password, // In production, hash this!
    role,
  });

  // Auto-login
  const userSession = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
  };

  Storage.set("currentUser", userSession);

  showToast(`Account created! Welcome, ${name}!`, "success");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 1000);
}
