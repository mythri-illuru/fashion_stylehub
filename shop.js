const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        category: "Men",
        price: 799,
        rating: 4.5,
        image: "👕"
    },
    {
        id: 2,
        name: "Women's Dress",
        category: "Women",
        price: 1499,
        rating: 4.8,
        image: "👗"
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "Men",
        price: 2499,
        rating: 4.6,
        image: "👟"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Accessories",
        price: 3999,
        rating: 4.9,
        image: "⌚"
    }
];


 let filteredProducts = [...products];
function displayProducts(productList = filteredProducts) {

    const shopProducts = document.querySelector(".shop-products");
  
    shopProducts.innerHTML = "";

    if(productList.length === 0){

        shopProducts.innerHTML = `
            <h2 class="no-products">
                No Products Found
            </h2>
        `;

        return;
    }

    productList.forEach(product => {

        shopProducts.innerHTML += `

        <div class="product-card" onclick="openProduct(${product.id})">

            <div class="product-image">
                ${product.image}
            </div>

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.category}</p>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <h4>₹${product.price}</h4>

                <button class="wishlist-btn" onclick="addToWishlist(${product.id})">
                 ❤️ Wishlist
                   </button>

                   <button class="cart-btn" onclick="addToCart(${product.id})">
              Add to Cart
             </button>

            </div>

        </div>

        `;

    });

}

function filterProducts(category, searchText = "") {

    filteredProducts = products.filter(product => {

        const matchCategory =
            category === "All" || product.category === category;

        const matchSearch =
            product.name.toLowerCase().includes(searchText.toLowerCase());

        return matchCategory && matchSearch;

    });

    displayProducts(filteredProducts);

}



// Search Input
const searchInput = document.getElementById("searchInput");

let currentCategory = "All";

// Search Functionality
searchInput.addEventListener("keyup", () => {

    filterProducts(currentCategory, searchInput.value);

});

// Category Filter Buttons
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected category
        currentCategory = button.dataset.category;

        // Filter products
        filterProducts(currentCategory, searchInput.value);

    });

});

// Display all products when page loads
displayProducts(products);

function addToCart(id) {

    const product = products.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart!");
}


function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
    });

    document.getElementById("cartCount").textContent = totalItems;

}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartCount();

alert(product.name + " added to cart!");

function addToWishlist(id){

    const product = products.find(item => item.id === id);

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    const exists = wishlist.find(item => item.id === id);

    if(exists){

        alert("Product already in wishlist!");

        return;

    }

    wishlist.push(product);

    localStorage.setItem("wishlist",JSON.stringify(wishlist));

   
showToast(product.name + " ❤️added to wishlist!");

}

function openProduct(id){

    const product = products.find(item => item.id === id);

    localStorage.setItem("selectedProduct", JSON.stringify(product));

    window.location.href = "product.html";

}