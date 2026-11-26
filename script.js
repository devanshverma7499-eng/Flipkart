
let cartCount = 0;

function addToCart() {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;

    alert("Product added to cart successfully!");
}

function buyNow() {
    alert("Thank you! Your order process has started.");
}

// Product Search
document.getElementById("search").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {

        let productName = product.querySelector("h3").innerText.toLowerCase();

        if(productName.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});
