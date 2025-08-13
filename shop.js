let productSection = document.getElementById('productSection');
fetch("./products.json")
    .then(response => response.json())
    .then(data => {
        let i = 0;
        while (i < data.length) {
            console.log(data[i]);
            let product = data[i];
            let productArea = document.createElement("div");
            productArea.innerHTML = `<div style="background-image: url(${product.hoverImage}); background-size: contain;"><img alt=${product.alt} src=${product.image}></div><div class="productName">${product.name}</div><div class="price">$${product.price} <del class="pastPrice">$${product.pastPrice}</del></div><div class="productDescription">${product.description}</div>`;
            productArea.classList.add("productBox");
            productSection.appendChild(productArea);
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