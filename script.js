
// Product Details
let products = [];

// Shopping Cart
let cart = [];

// Display Products

async function displayProducts() {
    try {
        const response = await fetch("http://localhost:5000/api/products");

        products = await response.json();

        const productList = document.getElementById("product-list");
        productList.innerHTML = "";

        products.forEach(product => {
            productList.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}">
                    <h3>${product.name}</h3>
                    <p>₹${product.price}</p>
                    <button onclick="addToCart('${product._id}')">
                        Add to Cart
                    </button>
                </div>
            `;
        });

    } catch (error) {
        console.log("Unable to load products:", error);
    }
}


// Add Product to Cart

function addToCart(id) {
    const product = products.find(item => item._id === id);

    if (!product) {
        alert("Product not found!");
        return;
    }

    const existingItem = cart.find(item => item._id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();

    alert(product.name + " added to cart!");
}


// Update Cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>₹${item.price} x ${item.quantity}</p>
                <button onclick="removeFromCart('${item._id}')">Remove</button>
                    Remove
                </button>
            </div>
        `;
    });

    cartCount.innerText = count;
    totalElement.innerText = "Total: ₹" + total;
}

// Remove Product
function removeFromCart(id) {
    cart = cart.filter(item => item._id !== id);
    updateCart();
}

// Show Cart
function showCart() {
    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });
}

// Load Products
displayProducts();

function filterProducts() {
    const searchValue = document.getElementById("search-input").value.toLowerCase();
    const categoryValue = document.getElementById("category-filter").value.toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            product.category.toLowerCase() === categoryValue;

        return matchesSearch && matchesCategory;
    });

    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    filteredProducts.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart('${product._id}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}
updateCart();

// Show Checkout Page
function showCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const checkout = document.getElementById("checkout");

    checkout.style.display = "block";

    checkout.scrollIntoView({
        behavior: "smooth"
    });
}

// Place Order

document.getElementById("checkout-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderData = {
        customerName: document.getElementById("customer-name").value,
        email: document.getElementById("customer-email").value,
        phone: document.getElementById("customer-phone").value,
        address: document.getElementById("customer-address").value,
        paymentMethod: document.getElementById("payment-method").value,
        items: cart
    };

    try {
        const response = await fetch("http://localhost:5000/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Order failed!");
            return;
        }

        alert("Order placed successfully!\nThank you, " + orderData.customerName);

        cart = [];
        updateCart();
        this.reset();

        document.getElementById("checkout").style.display = "none";

    } catch (error) {
        alert("Unable to place order. Please try again.");
        console.log(error);
    }
});

