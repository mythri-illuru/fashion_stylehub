const ordersList = document.getElementById("ordersList");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

function displayOrders() {

    if (orders.length === 0) {

        ordersList.innerHTML = `
            <h3 style="text-align:center;">
                No Orders Yet 📦
            </h3>
        `;

        return;
    }

    ordersList.innerHTML = "";

    orders.forEach((order, index) => {

        ordersList.innerHTML += `

        <div class="order-card">

            <h3>Order #${index + 1}</h3>

            <p><strong>Date :</strong> ${order.date}</p>

            <p><strong>Total :</strong> ₹${order.total}</p>

            <p><strong>Status :</strong>
                <span class="status">${order.status}</span>
            </p>

            <h4>Products</h4>

            <ul>

                ${order.items.map(item => `
                    <li>
                        ${item.name} × ${item.quantity}
                        - ₹${item.price * item.quantity}
                    </li>
                `).join("")}

            </ul>

        </div>

        `;

    });

}

displayOrders();