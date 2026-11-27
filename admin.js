
const API_URL = "http://localhost:5000/api";

// Load products from MongoDB
async function loadAdminProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();

        const productList = document.getElementById("admin-product-list");
        productList.innerHTML = "";

        products.forEach(product => {
            productList.innerHTML += `
                <div class="admin-product">
                    <img src="${product.image || ''}" alt="${product.name}">
                    <div>
                        <h4>${product.name}</h4>
                        <p>₹${product.price}</p>
                        <p>Stock: ${product.stock}</p>
                    </div>
                    <button onclick="deleteProduct('${product._id}')">
                        Delete
                    </button>
                </div>
            `;
        });

    } catch (error) {
        console.log("Unable to load products:", error);
    }
}

// Load products when the page opens
loadAdminProducts();

async function deleteProduct(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/products/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Unable to delete product.");
            return;
        }

        alert("Product deleted successfully!");

        loadAdminProducts();

    } catch (error) {
        console.log("Delete error:", error);
        alert("Unable to delete product.");
    }
}

document.getElementById("product-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const productData = {
        name: document.getElementById("product-name").value,
        price: Number(document.getElementById("product-price").value),
        category: document.getElementById("product-category").value,
        image: document.getElementById("product-image").value,
        description: document.getElementById("product-description").value,
        stock: Number(document.getElementById("product-stock").value)
    };

    try {
        const response = await fetch(`${API_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(productData)
        });

        if (!response.ok) {
            alert("Unable to add product!");
            return;
        }

        alert("Product added successfully!");
        this.reset();
        loadAdminProducts();

    } catch (error) {
        alert("Unable to connect to backend!");
        console.log(error);
    }
});
// Load customer orders
async function loadAdminOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();

        const orderList = document.getElementById("admin-order-list");
        orderList.innerHTML = "";

        if (orders.length === 0) {
            orderList.innerHTML = "<p>No orders yet.</p>";
            return;
        }

        orders.forEach(order => {
            orderList.innerHTML += `
                <div class="admin-product">
                    <div>
                        <h4>${order.customerName}</h4>
                        <p>Email: ${order.email}</p>
                        <p>Total: ₹${order.total}</p>
                        <p>Payment: ${order.paymentMethod}</p>
                        <p>Date: ${new Date(order.createdAt).toLocaleString()}</p>
                        <p>Products: ${order.items.map(item => `${item.name} x ${item.quantity}`).join(", ")}</p>
                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.log("Unable to load orders:", error);
    }
}

loadAdminOrders();