function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPass").value;

    if(email === "" || pass === "") {
        alert("Please fill all fields!");
        return;
    }

    alert("Login Successful!");
    window.location.href = "homepage.html"; 
}

function signupUser() {
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPass").value;

    if(name === "" || email === "" || pass === "") {
        alert("Please fill all fields!");
        return;
    }

    alert("Signup Successful!");
    window.location.href = "login.html"; 
}
