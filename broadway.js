let cart = [];
let total = 0;

const cartBtn = document.querySelector('#cart-btn');
const closeCartBtn = document.querySelector('#close-cart');
const cartContainer = document.querySelector('.cart-container');
const cartItemsContainer = document.querySelector('#cart-items');
const cartCountElement = document.querySelector('#cart-count');
const totalPriceElement = document.querySelector('#total-price');
const navbar = document.querySelector('.navbar');
const menuBtn = document.querySelector('#menu-btn');

// Toggle Mobile Menu
menuBtn.onclick = () => {
    navbar.classList.toggle('active');
    cartContainer.classList.remove('active');
}

// Toggle Cart Sidebar
cartBtn.onclick = () => {
    cartContainer.classList.toggle('active');
    navbar.classList.remove('active');
    renderCart();
}

closeCartBtn.onclick = () => {
    cartContainer.classList.remove('active');
}

// Add Item to Cart
function addToCart(itemName, itemPrice) {
    // Check if item already exists
    const existingItem = cart.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: itemName, price: itemPrice, quantity: 1 });
    }
    
    updateCartTotal();
    // Visual feedback
    alert(itemName + " added to cart!");
}

// Update Totals and Count
function updateCartTotal() {
    total = 0;
    let count = 0;
    
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });
    
    totalPriceElement.innerText = total.toFixed(2);
    cartCountElement.innerText = count;
}

// Render Cart Items in Sidebar
function renderCart() {
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        return;
    }

    cart.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>$${item.price} x ${item.quantity}</p>
            </div>
            <i class="fas fa-trash" style="cursor:pointer; color:red;" onclick="removeItem(${index})"></i>
        `;
        cartItemsContainer.appendChild(div);
    });
}

// Remove Item from Cart
function removeItem(index) {
    cart.splice(index, 1);
    updateCartTotal();
    renderCart();
}

// Close sidebar on scroll
window.onscroll = () => {
    navbar.classList.remove('active');
    cartContainer.classList.remove('active');
}