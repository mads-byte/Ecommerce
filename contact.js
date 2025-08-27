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
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("user-name");
const nameWarning = document.getElementById("name-warning");
const emailInput = document.getElementById("user-email");
const emailWarning = document.getElementById("email-warning");
const message = document.getElementById("user-message");
const messageWarning = document.getElementById("message-warning");
const dropdown = document.getElementById("purpose");
const submit = document.getElementById("submit");
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; //stores the pattern that valid emails must follow
const namePattern = /^[a-zA-Z]{2,}$/; //stores the pattern that valid names must follow


const validator = { // an object storing all contact form validation related funtionality
    validateEmail: function () {
        if (!emailPattern.test(emailInput.value) || !emailInput.value) { //tests
            emailWarning.textContent = "(Please enter a valid email)";
            return false
        }
        else {
            emailWarning.textContent = "";
            return true
        }
    },
    validateName: function () {
        if (!namePattern.test(nameInput.value) || !nameInput.value) {
            nameWarning.textContent = "(Please enter a valid name)";
            return false
        }
        else {
            nameWarning.textContent = "";
            return true
        }
    },
    messageRequired: function () {
        let selected = dropdown.options[dropdown.selectedIndex].value;
        let needsMessage = false;
        if (selected === "other") {
            needsMessage = true
            if (!message.value) {
                messageWarning.textContent = "(Please specify reason for contact)"
            }
            return true
        }
        else {
            messageWarning.textContent = ""
            return false
        }
    }
}





form.addEventListener("submit", (e) => {
    let isEmail = validator.validateEmail(); //runs email validation
    let isName = validator.validateName(); //runs email validation
    let needsMessage = validator.messageRequired();
    if (!isEmail || !isName) { //check if either the name or email are invalid
        e.preventDefault(); //prevents form submission if any fields are invalid
    }
    else if (needsMessage && !message.value) {
        e.preventDefault();
    }
});
