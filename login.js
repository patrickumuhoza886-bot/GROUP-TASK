function loginUser() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please enter email and password");
        return;
    }

    const storedUser = localStorage.getItem("userAccount");

    if (!storedUser) {
        alert("No account found. Please create an account first.");
        return;
    }

    const user = JSON.parse(storedUser);

    if (email === user.email && password === user.password) {
        // Save logged-in user
        localStorage.setItem("loggedInUser", JSON.stringify(user));

        // Redirect to dashboard
        window.location.href = "dashboard.html";
    } else {
        alert("Incorrect email or password");
    }
}
