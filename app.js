const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

// Toggle forms
document.getElementById("showLogin").onclick = function (e) {
    e.preventDefault();
    registerForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
};

document.getElementById("showRegister").onclick = function (e) {
    e.preventDefault();
    loginForm.classList.add("hidden");
    registerForm.classList.remove("hidden");
};

// Signup handler
registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!firstName || !lastName || !email || !password) {
        swal("Error", "Please fill in all required fields.", "error");
        return;
    }

    if (!emailPattern.test(email)) {
        swal("Error", "Please enter a valid email address.", "error");
        return;
    }

    if (password.length < 8) {
        swal("Error", "Password should be at least 8 characters.", "error");
        return;
    }

    let users= JSON.parse(localStorage.getItem("usersData")) || [];

    const duplicateUser = users.find(user => user.email === email);
    if (duplicateUser) {
        swal("Warning", "Email already registered! Redirecting to login...", "warning");
        setTimeout(() => {
            registerForm.classList.add("hidden");
            loginForm.classList.remove("hidden");
        }, 1500);
        return;
    }

    users.push({ firstName, lastName, email, password });
    localStorage.setItem("usersData", JSON.stringify(users));

    swal("Success", "Registration successful! You can now login.", "success")
            registerForm.reset();
            registerForm.classList.add("hidden");
            loginForm.classList.remove("hidden");
});

// Login handler
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const emailLogin = document.getElementById("emailLogin").value.trim();
    const passwordLogin = document.getElementById("passwordLogin").value.trim();

    let users = JSON.parse(localStorage.getItem("usersData")) || [];
    const user = users.find(u => u.email === emailLogin && u.password === passwordLogin);

    if (!user) {
        swal("Error", "Invalid email or password.", "error");
        return;
    }

    swal("Success", `Welcome back, ${user.firstName}!`, "success")
      
            loginForm.reset();
            // Redirect or load dashboard
            window.location.href = "dashboard.html";
});
