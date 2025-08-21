function validateLoginForm() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please enter both username and password.");
        return false;
    }

    localStorage.setItem("username", username);

    return true;
}

function validateRegisterForm() {
    var newUsername = document.getElementById("newUsername").value;
    var newPassword = document.getElementById("newPassword").value;

    if (newUsername === "" || newPassword === "") {
        alert("Please enter both username and password for registration.");
        return false;
    }

    localStorage.setItem("username", newUsername);

    return true;
}

/*function thankyou(){
    document.writeln("<h2 style=/""text-align: center; margin: auto;"">Thank you for your valueable feedback :)");
    document.write("We'll try to get back to you as soon as possible!</h2>");
}   */

function thankyou() {
    document.writeln("<h2 style='text-align: center; margin: auto;'>Thank you for your valuable feedback :)");
    document.write("We'll try to get back to you as soon as possible!</h2>");
}
