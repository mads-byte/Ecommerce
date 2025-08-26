const menuItems = document.getElementById("menu-items");
menuItems.style.maxHeight = "0px";
function toggleMobileMenu() {
    if (menuItems.style.maxHeight == "0px") {
        menuItems.style.maxHeight = "300px";
    }
    else {
        menuItems.style.maxHeight = "0px";
    }
}
const nameInput = document.getElementById("user-name");
const emailInput = document.getElementById("user-email"); //initialize email input as a variable
const nameWarning = document.getElementById("name-warning");
const emailWarning = document.getElementById("email-warning");
const submit = document.getElementById("submit"); //initialize email input as email variable variable
const message = document.getElementById("user-message"); //initialize message input as message variable
const form = document.getElementById("contact-form");
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; //stores the pattern valid emails must follow
const namePattern = /^[a-zA-Z]{2,}$/;

function validateEmail() {
    if (!emailPattern.test(emailInput.value) || !emailInput.value) {
        emailWarning.textContent = "(Please enter a valid email)";
        return false
    }
    else {
        emailWarning.textContent = "";
        return true
    }
};

function validateName() {
    if (!namePattern.test(nameInput.value) || !nameInput.value) {
        nameWarning.textContent = "(Please enter a valid name)";
        return false
    }
    else {
        nameWarning.textContent = "";
        return true
    }
};

emailInput.addEventListener("input", () => {
    console.log(emailPattern.test(emailInput.value))
});
//nameInput.addEventListener("input")

form.addEventListener("submit", (e) => {
    validateEmail(); //runs email validation
    validateName(); //runs email validation
    if (!validateEmail() || !validateName()) { //check if either the name or email are invalid
        e.preventDefault(); //prevent form submission
    }
});
