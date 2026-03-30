const signupForm = document.getElementById("signupForm");
const signinForm = document.getElementById("signinForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;

        let name = document.getElementById("name");
        let email = document.getElementById("email");
        let phone = document.getElementById("phone");
        let city = document.getElementById("city");
        let password = document.getElementById("pass");
        let cpassword = document.getElementById("cpass");

        let nameRegex = /^[A-Za-z ]+$/;
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let phoneRegex = /^[0-9]{10}$/;
        let cityRegex = /^[A-Za-z ]+$/;
        let passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

        document.querySelectorAll(".error").forEach(e => e.innerText = "");

        if(!nameRegex.test(name.value)) {
            showError(name,"nameError", "Enter valid name");
            isValid = false; 
        } else {
            showSuccess(name, "nameError");
        }

        if(!emailRegex.test(email.value)) {
            showError(email,"emailError", "Enter a valid email (example@mail.com)");
            isValid = false; 
        } else {
            showSuccess(email, "emailError");
        }

        if(!phoneRegex.test(phone.value)) {
            showError(phone,"phoneError", "Enter 10 digit number");
            isValid = false; 
        } else {
            showSuccess(phone, "phoneError");
        }

        if(!cityRegex.test(city.value)) {
            showError(city,"cityError", "Only alphabets alloweď");
            isValid = false; 
        } else {
            showSuccess(city, "cityError");
        }


        if(!passwordRegex.test(password.value)) {
            showError(password,"passError", "Enter a strong password with min 8 chars with letters and numbers");
            isValid = false; 
        } else {
            showSuccess(password, "passError");
        }


        if(password.value !== cpassword.value) {
            showError(cpassword,"cpassError", "Passwords do not match");
            isValid = false;
        } else {
            showSuccess(cpassword,"cpassError");
        }

        if(!isValid) return;


        let user = {
            name : name.value, 
            email : email.value, 
            phone : phone.value, 
            city : city.value, 
            password : password.value
        };

        localStorage.setItem(email.value, JSON.stringify(user));

        alert("Signup Successful");

        window.location.href = "SignIn.html";
    
    });
}

function togglePassword(id, btn) {

    let field = document.getElementById(id);
    let icon = btn.querySelector("i"); 

    if (field.type === "password") {
        field.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        field.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

function showError(input, errorId, msg){

    document.getElementById(errorId).innerText = msg;
    input.classList.remove("input-success");
    input.classList.add("input-error");
    
}

function showSuccess(input, errorId) {

    document.getElementById(errorId).innerText = "";
    input.classList.remove("input-error");
    input.classList.add("input-success");

}

if(signinForm) {
    signinForm.addEventListener("submit" , function(e) {
        e.preventDefault();

        let isValid = true;

        let emailValue = document.getElementById("loginEmail");
        let passValue = document.getElementById("loginPass");

        document.querySelectorAll(".error").forEach(e => e.innerText = "");

        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailRegex.test(emailValue.value)) {
            showError(emailValue,"loginEmailError","Enter valid email");
            isValid = false;
        } else {
            showSuccess(emailValue,"loginEmailError");
        }

        if(passValue.value === "") {
            showError(passValue,"loginPassError","Enter password");
            isValid = false;
        }

        if(!isValid) return;

        let userData = localStorage.getItem(emailValue.value);

        if(!userData) {
            showError(emailValue,"loginEmailError","User not registered");
            return;
        }

        let user = JSON.parse(userData);

        if(user.password !== passValue.value) {
            showError(passValue,"loginPassError","Incorrect password");
            return;

        }

        alert("Login Successful");

        localStorage.setItem("loggedInUser",emailValue.value);

        window.location.href = "travelapp.html";



    });
}

