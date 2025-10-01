//This section returns a promise that resolves to a response object and uses the .json method to make the data set readable to JavaScript
//It then iterates over the array contained in the json file and generates styled divs for each item in the array using a for loop
//It then appends them (nests them) in a div that already exits in the html
fetch("./products.json")
    .then(response => response.json())
    .then(data => {
        let productSection = document.getElementById('productSection');
        let i = 0;
        while (i < data.length) {
            console.log(data[i]);
            let product = data[i];
            let productArea = document.createElement("div");
            productArea.innerHTML = `<div style="background-image: url(assets/${product.hoverImage}); background-size: contain;">
                                        <img alt=${product.alt} src=assets/${product.image}>
                                    </div>
                                    <div class="productName">${product.name}</div>
                                    <div class="price">$${product.price} 
                                        <del class="pastPrice">$${product.pastPrice}</del>
                                    </div>
                                    <div class="productDescription">${product.description}</div>`;
            productArea.classList.add("productBox");
            productSection.appendChild(productArea);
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