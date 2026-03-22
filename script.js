

// Login form validation
function validateLogin() {
    var email = document.getElementById("login-email").value;
    var password = document.getElementById("login-password").value;

    if (email == "" || password == "") {
        alert("Please fill in all fields.");
        return false;
    }
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Please enter a valid email address.");
        return false;
    }
    alert("Login successful!");
    return true;
}

// Register form validation
function validateRegister() {
    var name = document.getElementById("reg-name").value;
    var email = document.getElementById("reg-email").value;
    var password = document.getElementById("reg-password").value;
    var confirm = document.getElementById("reg-confirm").value;

    if (name == "" || email == "" || password == "" || confirm == "") {
        alert("Please fill in all fields.");
        return false;
    }
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Please enter a valid email address.");
        return false;
    }
    if (password.length < 6) {
        alert("Password must be at least 6 characters.");
        return false;
    }
    if (password != confirm) {
        alert("Passwords do not match.");
        return false;
    }
    alert("Registration successful!");
    return true;
}

// Contact form validation
function validateContact() {
    var name = document.getElementById("contact-name").value;
    var email = document.getElementById("contact-email").value;
    var message = document.getElementById("contact-message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill in all fields.");
        return false;
    }
    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Please enter a valid email address.");
        return false;
    }
    alert("Message sent successfully!");
    return true;
}


