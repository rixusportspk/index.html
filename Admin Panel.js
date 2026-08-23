const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "12345";

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {

        loginMessage.style.color = "#00ff88";
        loginMessage.textContent = "Login successful...";

        setTimeout(() => {

            window.location.href = "dashboard.html";

        }, 800);

    } else {

        loginMessage.style.color = "#ff3b30";
        loginMessage.textContent =
            "Invalid username or password.";

    }
 
});