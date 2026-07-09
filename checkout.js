const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const order = {

        name: document.getElementById("name").value,
        address: document.getElementById("address").value,
        phone: document.getElementById("phone").value,
        payment: document.getElementById("payment").value,
        date: new Date().toLocaleString()

    };

    localStorage.setItem("order", JSON.stringify(order));

    localStorage.removeItem("cart");
      showToast("🎉 Order Placed Successfully");
      setTimeout(() => {
    
}, 1000);
    window.location.href = "success.html";

});