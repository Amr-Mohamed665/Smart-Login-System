var user = JSON.parse(localStorage.getItem("loggedInUser"));
var welcomeMsg = document.getElementById("welcomeMsg");
var logoutBtn = document.getElementById("logoutBtn");

if (!user) {
  window.location.href = "index.html";
} else {
  welcomeMsg.textContent = "Welcome " + user.name + "!";
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
});
