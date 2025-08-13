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

let nameInput = document.getElementById("user-name").value; //initialize user name input as a variable
let emailInput = document.getElementById("user-email"); //initialize email input as a variable
let submit = document.getElementById("submit"); //initialize email input as email variable variable
let message = document.getElementById("user-message"); //initialize message input as message variable

submit.addEventListener("submit", () => {
    if (!emailInput.value.includes("@")) { //check if the input does not contain "@"
        window.alert("Please enter a valid email");
        submit.preventDefault; //prevent form submission
    }
    else if (!message.value.includes(".")) { //check if the email input does not contain "."
        window.alert("Please enter a valid message");
        submit.preventDefault; //prevent form submission
    }
});
