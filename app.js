const products = [
    { name: "Wheat", price: 50 },
    { name: "Bajra", price: 40 },
    { name: "Jowar", price: 45 },
    { name: "Moong", price: 70 }
];

const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cartData = [];

// Load products
products.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    productList.appendChild(div);
});

function addToCart(index) {
    cartData.push(products[index]);
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cartData.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });
    cartTotal.textContent = total;
}

// Open cart on click
cartBtn.addEventListener("click", () => {
    cart.classList.add("active");
});

// Close cart
closeCart.addEventListener("click", () => {
    cart.classList.remove("active");
});
