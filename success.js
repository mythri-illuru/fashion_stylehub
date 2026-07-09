const orderId = "ORD" + Math.floor(Math.random() * 1000000);

document.getElementById("orderId").textContent = orderId;

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length > 0) {

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({

        items: cart,

        total: total,

        date: new Date().toLocaleString(),

        status: "Processing"

    });

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

}