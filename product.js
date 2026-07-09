const product = JSON.parse(localStorage.getItem("selectedProduct"));

document.getElementById("productImage").src = product.image;
document.getElementById("productName").textContent = product.name;
document.getElementById("productCategory").textContent = product.category;
document.getElementById("productPrice").textContent = "₹" + product.price;


document.getElementById("addToCartBtn").addEventListener("click", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    showToast("🛒 Product added to cart!");

});