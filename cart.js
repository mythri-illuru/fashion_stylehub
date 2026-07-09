const cartItems = document.getElementById("cartItems");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart(){

    if(cart.length === 0){

        cartItems.innerHTML = `
            <h3>Your cart is empty.</h3>
        `;

        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <div>

                <h3>${item.name}</h3>

                <p>${item.category}</p>

                <h4>Price : ₹${item.price}</h4>

               <p>Quantity : ${item.quantity}</p>

                 <p>Subtotal : ₹${item.price * item.quantity}</p>

            </div>

            


        <button onclick="decreaseQuantity(${item.id})">-</button>

        <button onclick="increaseQuantity(${item.id})">+</button>

        <button onclick="removeItem(${index})">Remove</button>

        </div>

        `;

    });

    cartItems.innerHTML += `

    <h2 style="text-align:right;margin-top:30px;">

        Total : ₹${total}

    </h2>

    `;

}

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

displayCart();
function increaseQuantity(id) {

    const product = cart.find(item => item.id === id);

    product.quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

function decreaseQuantity(id) {

    const product = cart.find(item => item.id === id);

    if (product.quantity > 1) {

        product.quantity--;

    } else {

        cart = cart.filter(item => item.id !== id);

    }

    
    localStorage.setItem("cart", JSON.stringify(cart));

      updateCartCount();

     displayCart();

}


updateCartStorage();
function updateCartStorage(){

    localStorage.setItem("cart", JSON.stringify(cart));

}