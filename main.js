const passwordInput = document.getElementById("password");
const loginInput = document.getElementById("login");
const loginBtn = document.getElementById("loginBtn");
const result = document.getElementById("result");

loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  let password = passwordInput.value;
  let login = loginInput.value;

  if (password === "1234" && login === "admin") {
    result.textContent = "Xush kelibsiz !";
    result.style.color = "green";
  } else {
    result.textContent = "Login yoki Parol xato !";
    result.style.color = "red";
  }
});
