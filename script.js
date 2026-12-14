
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 45000,
        image: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 2,
        name: "Mobile Phone",
        price: 15000,
        image: "https://placehold.co/300x200?text=Mobile"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1200,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 2500,
        image: "https://placehold.co/300x200?text=Watch"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart();
    alert("Product added to cart!");
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCount();
    showCart();
}

function updateCount() {
    document.getElementById("count").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);
}

function showCart() {
    const container = document.getElementById("cart");
    let total = 0;

    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);

        if (!product) return "";

        const subtotal = product.price * item.quantity;
        total += subtotal;

        return `
            <p>
                ${product.name} - ₹${product.price}
                × ${item.quantity}
                <button onclick="removeItem(${item.id})">
                    Remove
                </button>
            </p>
        `;
    }).join("");

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    saveCart();
}

displayProducts();
updateCount();
showCart();
