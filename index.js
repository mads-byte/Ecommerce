//This section returns a promise that resolves to a response object and uses the .json method to make the data set readable to JavaScript
//It then iterates over the array contained in the json file for only 3 items and generates styled divs for each of the 3 items using a for loop
//It then appends them (nests them) in a div that already exits in the html
fetch("./products.json")
    .then(response => response.json())
    .then(data => {
        let featuredList = document.getElementById('featuredList');
        let i = 0;
        while (i < 3) {
            console.log(data[i]);
            let item = data[i];
            let featuredItem = document.createElement("div");
            featuredItem.classList.add("featuredImg");
            featuredItem.innerHTML = `<img alt="a featured suitcase of the season" src=assets/${item.image}>`;
            featuredList.appendChild(featuredItem);
            i += 1;
        }
    });


//This section handles the toggling of the hamburger menu on screen sizes of < 800px
//Max height is set to zero to hide the menu if it is visible and sets it to 300px to display it if it is hidden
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

