function validateForm() {


    let isValid = true;

    let userName = document.getElementById("uName").value.trim();
    let pass = document.getElementById("pass").value.trim();

    let uNameError = document.getElementById("uNameError").innerHTML = "";
    let passError = document.getElementById("passError").innerHTML = "";

    let blockCount = 0, smallCount = 0, spCharCount = 0, numCount = 0, count = 0;
    for (let i=0; i<userName.length; i++) {
        let c = userName[i];
        if (c >= 'A' && c <= 'Z')
            blockCount++;
        else if (c >= 'a' && c <= 'z')
            smallCount++;
        else if (c >= '0' && c <= '9')
            numCount++;
        else
            spCharCount++;
        count++;
    }
    if (blockCount == 0 || smallCount == 0 || spCharCount == 0 || numCount == 0 || count < 8) {
        document.getElementById("uNameError").innerHTML = "User name should contain one Block Letter, one special character, not be less than 8 characters length";
        isValid = false;
    }

    let bCount = 0, sCount = 0, spCount = 0, nCount = 0, passCount = 0;
    for (let i=0; i<pass.length; i++) {
        let c = pass[i];
        if (c >= 'A' && c <= 'Z')
            bCount++;
        else if (c >= 'a' && c <= 'z')
            sCount++;
        else if (c >= '0' && c <= '9')
            nCount++;
        else
            spCount++;
        passCount++;
    }
    if (bCount == 0 || sCount == 0 || spCount == 0 || nCount == 0 || passCount < 8) {
        document.getElementById("passError").innerHTML = "Password should contain one Block Letter, one special character, not be less than 8 characters length";
        isValid = false;
    }

    if (isValid)
        alert("Log-in successful")

    return isValid;
}