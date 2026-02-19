document.addEventListener("DOMContentLoaded", () => {

    // ===== REGISTER PAGE =====
    const registerBtn = document.querySelector(".btn");
    const inputs = document.querySelectorAll(".input input");

    if (registerBtn && inputs.length === 4) {

        registerBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const fullName = inputs[0].value.trim();
            const email = inputs[1].value.trim();
            const password = inputs[2].value.trim();
            const confirmPassword = inputs[3].value.trim();

            if (!fullName || !email || !password || !confirmPassword) {
                alert("Please fill all fields");
                return;
            }

            if (password.length < 6) {
                alert("Password must be at least 6 characters");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match");
                return;
            }

            const user = {
                fullName,
                email,
                password
            };

            localStorage.setItem("userAccount", JSON.stringify(user));

            alert("Account created successfully!");
            window.location.href = "login.html";
        });
    }


    // ===== LOGIN PAGE =====
    const loginBtn = document.querySelector(".login-btn");

    if (loginBtn) {

        loginBtn.addEventListener("click", (e) => {
            e.preventDefault();

            const emailInput = document.querySelector(".email");
            const passwordInput = document.querySelector(".password");

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            const storedUser = JSON.parse(localStorage.getItem("userAccount"));

            if (!storedUser) {
                alert("No account found. Please register first.");
                return;
            }

            if (email === storedUser.email && password === storedUser.password) {
                alert("Login successful!");
                window.location.href = "dashboard.html";
            } else {
                alert("Invalid email or password");
            }
        });
    }

});
