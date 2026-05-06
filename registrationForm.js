function validateForm() {

    event.preventDefault();

    let isValid = true;

    let fname = document.getElementById("fname").value.trim();
    let lname = document.getElementById("lname").value.trim();
    let pass = document.getElementById("pass").value.trim();
    let mNo = document.getElementById("mNo").value.trim();
    let mail = document.getElementById("mail").value.trim();
    let addr = document.getElementById("addr").value.trim();

    let fnameError = document.getElementById("fnameError").innerHTML = "";
    let lnameError = document.getElementById("lnameError").innerHTML = "";
    let passError = document.getElementById("passError").innerHTML = "";
    let mNoError = document.getElementById("mNoError").innerHTML = "";
    let mailError = document.getElementById("mailError").innerHTML = "";
    let addrError = document.getElementById("addrError").innerHTML = "";

    let isAlpha = true;
    let alphaCount = 0;
    for (let i=0; i<fname.length; i++) {
        let c = fname[i];
        if ( !( (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z') ) ) {
            isAlpha = false;
            break;
        }
        alphaCount++;
    }
    if (!isAlpha) {
        document.getElementById("fnameError").innerHTML = "First name must only contain alphabets";
        isValid = false;
    }
    else if (alphaCount < 6) {
        document.getElementById("fnameError").innerHTML = "First name must be atleast 6 characters";
        isValid = false;
    }

    if (lname.length == 0) {
        document.getElementById("lnameError").innerHTML = "Last name cannot be empty";
        isValid = false;
    }

    if (pass.length < 6) {
        document.getElementById("passError").innerHTML = "Password must be more than 6 characters";
        isValid = false;
    }

    if (mail.includes("@gmail.com") === false) {
        document.getElementById("mailError").innerHTML = "Domain name doesn't exist";
        isValid = false;
    }

    let numCount = 0;
    for (let i=0; i<mNo.length; i++) {
        let c = mNo[i];
        if (c < '0' || c > '9') {
            document.getElementById("mNoError").innerHTML = "Mobile number must only contain digits";
            isValid = false;
            break;
        }
        numCount++;
    }
    if (numCount != 10) {
        document.getElementById("mNoError").innerHTML = "Mobile number must be exactly 10 digits";
        isValid = false;
    }

    if (addr === "") {
        document.getElementById("addrError").innerHTML = "Address can't be empty";
        isValid = false;
    }

    return isValid;
}