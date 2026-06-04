// --- Page Navigation Management ---
function showPage(pageId) {
    const homePage = document.getElementById('home-page');
    const shopPage = document.getElementById('shop-page');
    const navHome = document.getElementById('nav-home');
    const navShop = document.getElementById('nav-shop');

    if (pageId === 'home') {
        homePage.style.display = 'flex';
        shopPage.style.display = 'none';
        navHome.classList.add('active');
        navShop.classList.remove('active');
    } else if (pageId === 'shop') {
        homePage.style.display = 'none';
        shopPage.style.display = 'block';
        navShop.classList.add('active');
        navHome.classList.remove('remove');
        navHome.classList.remove('active');
    }
}

// --- Interactive Image Viewer ---
function switchView(view) {
    const mainImg = document.getElementById('main-product-img');
    const btnFront = document.getElementById('btn-front');
    const btnBack = document.getElementById('btn-back');
    const btnPerson = document.getElementById('btn-person');

    // Remove active class from all buttons
    btnFront.classList.remove('active');
    btnBack.classList.remove('active');
    btnPerson.classList.remove('active');

    // Switch image paths and set active button state
    if (view === 'front') {
        mainImg.src = 'shirt-front.jpg';
        btnFront.classList.add('active');
    } else if (view === 'back') {
        mainImg.src = 'shirt-back.jpg';
        btnBack.classList.add('active');
    } else if (view === 'person') {
        mainImg.src = 'person.jpg';
        btnPerson.classList.add('active');
    }
}

// --- Shopping Cart Engine ---
let cart = [];

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.toggle('open');
}

function addToCart() {
    const sizeSelect = document.getElementById('size-select');
    const selectedSize = sizeSelect.value;

    // Check if item size already exists in cart
    const existingItem = cart.find(item => item.size === selectedSize);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: 'OG Vintage Creator Tee',
            price: 25.99,
            size: selectedSize,
            quantity: 1
        });
    }

    updateCartUI();
    
    // Automatically slide open the cart drawer to show the premium animation
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.add('open');
}

function removeFromCart(size) {
    cart = cart.filter(item => item.size !== size);
    updateCartUI();
}

function updateCartUI() {
    const itemsContainer = document.getElementById('cart-items-container');
    const cartCountBadge = document.getElementById('cart-count');
    const totalElement = document.getElementById('cart-total-price');

    itemsContainer.innerHTML = '';
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-message">Your cart is currently empty.</p>';
    } else {
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;

            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>Size: ${item.size} | Qty: ${item.quantity}</p>
                    <p style="color: #45f3ff;">$${(item.price * item.quantity).toFixed(2)}</p>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart('${item.size}')">✕</button>
            `;
            itemsContainer.appendChild(itemElement);
        });
    }

    cartCountBadge.innerText = totalItems;
    totalElement.innerText = `$${totalPrice.toFixed(2)}`;
}

// --- Stripe Checkout Sandbox Execution ---
const stripeLinks = {
    'S': 'https://buy.stripe.com/test_6oE0160WlbXl1I43cc',
    'M': 'https://buy.stripe.com/test_00g4hmeph0mD5Yk3cd',
    'L': 'https://buy.stripe.com/test_8wM15adld0mD5Yk28a',
    'XL': 'https://buy.stripe.com/test_8wM15adld0mD5Yk28a'
};

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add a size to checkout.");
        return;
    }

    // Grab the primary item size currently selected in the user's checkout session
    const firstCartItem = cart[0].size;
    const directCheckoutUrl = stripeLinks[firstCartItem];

    if (directCheckoutUrl) {
        window.location.href = directCheckoutUrl;
    } else {
        alert("Checkout configuration error. Please choose another size.");
    }
}