function getLoggedInUser() {
  return JSON.parse(localStorage.getItem("loggedInUser"));
}

function redirectIfNotLoggedIn(requiredRole = null) {
  const user = getLoggedInUser();
  if (!user || (requiredRole && user.role !== requiredRole)) {
    alert("Please login with appropriate role.");
    window.location.href = "login.html";
  }
}

function handleLogout() {
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("loggedInUser");
      alert("Logged out successfully.");
      window.location.href = "login.html";
    });
  }
}
