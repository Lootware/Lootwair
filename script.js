// --- Page Navigation Management ---
function showPage(pageId) {
    const homePage = document.getElementById('home-page');
    const shopPage = document.getElementById('shop-page');
    const navHome = document.getElementById('nav-home');
    const navShop = document.getElementById('nav-shop');

    if (pageId === 'home') {
        if (homePage) homePage.style.display = 'flex';
        if (shopPage) shopPage.style.display = 'none';
        if (navHome) navHome.classList.add('active');
        if (navShop) navShop.classList.remove('active');
    } else if (pageId === 'shop') {
        if (homePage) homePage.style.display = 'none';
        if (shopPage) shopPage.style.display = 'block';
        if (navShop) navShop.classList.add('active');
        if (navHome) navHome.classList.remove('active');
    }
}

// --- Interactive Image Viewer ---
function switchView(view) {
    const mainImg = document.getElementById('main-product-img');
    const btnFront = document.getElementById('btn-front');
    const btnBack = document.getElementById('btn-back');
    const btnPerson = document.getElementById('btn-person');

    if (!mainImg) return;

    // Remove active class from all buttons if they exist
    if (btnFront) btnFront.classList.remove('active');
    if (btnBack) btnBack.classList.remove('active');
    if (btnPerson) btnPerson.classList.remove('active');

    // Switch image paths and set active button state
    if (view === 'front') {
        mainImg.src = 'shirt-front.jpg';
        if (btnFront) btnFront.classList.add('active');
    } else if (view === 'back') {
        mainImg.src = 'shirt-back.jpg';
        if (btnBack) btnBack.classList.add('active');
    } else if (view === 'person') {
        mainImg.src = 'person.jpg';
        if (btnPerson) btnPerson.classList.add('active');
    }
}

// --- Shopping Cart Engine ---
let cart = [];

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
        drawer.classList.toggle('open');
    }
}

function addToCart() {
    const sizeSelect = document.getElementById('size-select');
    if (!sizeSelect) return;
    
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
    
    // Automatically slide open the cart drawer
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
        drawer.classList.add('open');
    }
}

function removeFromCart(size) {
    cart = cart.filter(item => item.size !== size);
    updateCartUI();
}

function updateCartUI() {
    const itemsContainer = document.getElementById('cart-items-container');
    const cartCountBadge = document.getElementById('cart-count');
    const totalElement = document.getElementById('cart-total-price');

    if (!itemsContainer) return;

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

    if (cartCountBadge) cartCountBadge.innerText = totalItems;
    if (totalElement) totalElement.innerText = `$${totalPrice.toFixed(2)}`;
}

// --- Stripe Checkout Execution ---
// Note: Substitute these placeholder URLs with your live production Stripe payment links when ready.
const stripeLinks = {
    'S': 'https://buy.stripe.com/test_9B6cN53vvaYH63jacY6oo06',
    'M': 'https://buy.stripe.com/test_7sYfZhc21d6P0IZbh26oo09',
    'L': 'https://buy.stripe.com/test_dRmbJ1fed5En3Vb4SE6oo08',
    'XL': 'https://buy.stripe.com/test_5kQ3cv0jj9UD77n3OA6oo07'
};

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Add a size to checkout.");
        return;
    }

    // Grab the size of the first item in the cart to determine the checkout link
    const firstCartItemSize = cart[0].size;
    const directCheckoutUrl = stripeLinks[firstCartItemSize];

    if (directCheckoutUrl) {
        // Force an explicit top-level window redirect to bypass any iframe or security sandboxing
        window.location.assign(directCheckoutUrl);
    } else {
        alert("Checkout configuration error. Please choose another size.");
    }
}
