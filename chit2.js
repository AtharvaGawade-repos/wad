function validateForm() {

    let isValid = true;

    // Get values
    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let password = document.getElementById("password").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let address = document.getElementById("address").value.trim();

    // Clear previous errors
    document.getElementById("fnameError").innerHTML = "";
    document.getElementById("lnameError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("mobileError").innerHTML = "";
    document.getElementById("addressError").innerHTML = "";

    // 1. First Name Validation
    let nameRegex = /^[A-Za-z]+$/;
    if (fname.length < 6 || !nameRegex.test(fname)) {
        document.getElementById("fnameError").innerHTML =
            "First name must be alphabets and at least 6 characters.";
        isValid = false;
    }

    // 2. Last Name Validation
    if (lname === "") {
        document.getElementById("lnameError").innerHTML =
            "Last name cannot be empty.";
        isValid = false;
    }

    // 3. Password Validation
    if (password.length < 6) {
        document.getElementById("passError").innerHTML =
            "Password must be at least 6 characters.";
        isValid = false;
    }

    // 4. Email Validation
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("emailError").innerHTML =
            "Enter a valid email (example: name@domain.com)";
        isValid = false;
    }

    // 5. Mobile Number Validation
    let mobileRegex = /^[0-9]{10}$/;
    if (!mobileRegex.test(mobile)) {
        document.getElementById("mobileError").innerHTML =
            "Mobile number must be exactly 10 digits.";
        isValid = false;
    }

    // 6. Address Validation
    if (address === "") {
        document.getElementById("addressError").innerHTML =
            "Address cannot be empty.";
        isValid = false;
    }

    return isValid;
}