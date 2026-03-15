// Product Data
const products = [
    { id: 1, name: "Laptop", price: 45000 },
    { id: 2, name: "Smartphone", price: 15000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 },
    { id: 5, name: "Mouse", price: 800 },
    { id: 6, name: "Monitor", price: 8500 }
];

// Initialize Cart from localStorage
let cart = JSON.parse(localStorage.getItem('assignmentCart')) || [];

// DOM Elements
const productsListEl = document.getElementById('products-list');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const subtotalEl = document.getElementById('subtotal');
const discountRowEl = document.getElementById('discount-row');
const discountEl = document.getElementById('discount');
const totalEl = document.getElementById('total');
const clearCartBtn = document.getElementById('clear-cart-btn');

// Format Currency
function formatMoney(amount) {
    return "₹" + amount.toLocaleString('en-IN');
}

// Render Products
function renderProducts() {
    productsListEl.innerHTML = '';
    
    products.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p class="product-price">${formatMoney(product.price)}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productsListEl.appendChild(div);
    });
}

// Add Item to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// Change Quantity
function changeQuantity(productId, amount) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCart();
    }
}

// Remove Item completely
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Clear Entire Cart
function clearCart() {
    cart = [];
    updateCart();
}

// Update UI and localStorage
function updateCart() {
    // Save to localStorage
    localStorage.setItem('assignmentCart', JSON.stringify(cart));

    // Update Item Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountEl.textContent = totalItems;

    // Render Cart Items
    cartItemsEl.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p>Cart is empty.</p>';
    } else {
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <small>${formatMoney(item.price)}</small>
                </div>
                <div class="cart-item-controls">
                    <button class="btn btn-small" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn btn-small" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="btn btn-danger btn-small" onclick="removeFromCart(${item.id})">X</button>
                </div>
            `;
            cartItemsEl.appendChild(div);
        });
    }

    // Calculate Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;

    // Apply 5% discount if amount > 10,000
    if (subtotal > 10000) {
        discount = subtotal * 0.05;
        discountRowEl.style.display = 'block';
    } else {
        discountRowEl.style.display = 'none';
    }

    const total = subtotal - discount;

    // Update Amounts in DOM
    subtotalEl.textContent = formatMoney(subtotal);
    discountEl.textContent = "-" + formatMoney(discount);
    totalEl.textContent = formatMoney(total);
}

// Event Listeners
clearCartBtn.addEventListener('click', clearCart);

// Initialize on load
renderProducts();
updateCart();
