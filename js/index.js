var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var errorMsg = document.getElementById("error");
var loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function () {
  var email = emailInput.value.trim();
  var password = passwordInput.value.trim();

  if (!email || !password) {
    errorMsg.textContent = "All fields are required!";
    return;
  }

  var users = JSON.parse(localStorage.getItem("users")) || [];

  var userFound = false;
  var matchedUser = null;

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      userFound = true;
      matchedUser = users[i];
      break;
    }
  }

  if (!userFound) {
    errorMsg.textContent = "Invalid email or password!";
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
  window.location.href = "welcome.html";
});
