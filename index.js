let featuredList = document.getElementById('featuredList');
fetch("./products.json")
    .then(response => response.json())
    .then(data => {
        let i = 0;
        while (i < 3) {
            console.log(data[i]);
            let item = data[i];
            let featuredItem = document.createElement("div");
            featuredItem.classList.add("featuredImg");
            featuredItem.innerHTML = `<img alt="One of the featured suitcases of the season" src=${item.image}>`;
            featuredList.appendChild(featuredItem);
            i += 1;
        }
    });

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

