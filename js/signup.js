var nameInput = document.getElementById("name");
var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var errorMsg = document.getElementById("error");
var signupBtn = document.getElementById("signupBtn");

// Regex patterns
var nameRegex = /^[A-Za-z]{3,}$/;
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var passwordRegex =/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/

signupBtn.addEventListener("click", function () {
  var name = nameInput.value.trim();
  var email = emailInput.value.trim();
  var password = passwordInput.value.trim();

  if (!name || !email || !password) {
    errorMsg.textContent = "All fields are required!";
    return;
  }

  if (!nameRegex.test(name)) {
    errorMsg.textContent =
      "Name must contain only letters with a minimum of 3 characters!";
    return;
  }

  if (!emailRegex.test(email)) {
    errorMsg.textContent = "Please enter a valid email!";
    return;
  }

  if (!passwordRegex.test(password)) {
    errorMsg.textContent =
      "Password must be at least 8 chars with letters and numbers!";
    return;
  }

  var users = JSON.parse(localStorage.getItem("users")) || [];

  var emailExists = false;
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      emailExists = true;
      break;
    }
  }

  if (emailExists) {
    errorMsg.textContent = "Email already registered!";
    return;
  }

  var newUser = { name: name, email: email, password: password };
  users.push(newUser);

  localStorage.setItem("users", JSON.stringify(users));

  Swal.fire({
    title: "Sign-up Successful",
    icon: "success",
    timer: 20000,
    showConfirmButton: true,
  }).then(function () {
    window.location.href = "index.html";
  });
});
