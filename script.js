// ====== APPLICATION STATE ======
let cart = [];

// ====== CUSTOM CURSOR LOGIC ======
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

// Ensure cursor works only on non-touch devices
const isTouchDevice = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));

if (!isTouchDevice && cursorDot && cursorOutline) {
    // Hide default cursor across the body
    document.body.style.cursor = 'none';

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth trailing effect
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Make cursor react to interactive elements
    function bindCursorHover() {
        const interactives = document.querySelectorAll('button, a, .menu-card, .logo, .cart-icon-btn, .close-cart, .close-checkout, .qty-btn, .payment-option, .location');
        interactives.forEach(el => {
            el.addEventListener("mouseenter", () => {
                cursorOutline.style.transform = "translate(-50%, -50%) scale(1.6)";
                cursorOutline.style.backgroundColor = "rgba(255, 94, 0, 0.05)";
                cursorOutline.style.borderColor = "rgba(255, 94, 0, 0.5)";
            });
            el.addEventListener("mouseleave", () => {
                cursorOutline.style.transform = "translate(-50%, -50%) scale(1)";
                cursorOutline.style.backgroundColor = "transparent";
                cursorOutline.style.borderColor = "var(--primary-color)";
            });
        });
    }
} else {
    function bindCursorHover() { } // Empty function for touch devices
}

// ====== MENU RENDERING LOGIC ======
function renderMenu() {
    const container = document.getElementById('menu-container');
    if (!container || !window.menuData) return;

    // Group menu items by their category
    const categories = [];
    window.menuData.forEach(item => {
        if (!categories.includes(item.category)) {
            categories.push(item.category);
        }
    });

    // Generate HTML for each category
    categories.forEach(category => {
        // Create Category Wrapper
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'menu-category';

        // Setup Category Title
        const catTitle = document.createElement('h3');
        catTitle.className = 'category-title';
        catTitle.innerText = category;
        categoryDiv.appendChild(catTitle);

        // Create Grid for Items
        const gridDiv = document.createElement('div');
        gridDiv.className = 'menu-grid';

        // Filter and inject items
        const categoryItems = window.menuData.filter(item => item.category === category);
        categoryItems.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            // Add slight staggered transition delay for scroll animation
            card.style.transitionDelay = `${(index % 4) * 0.1}s`;

            // Add click event to add to cart
            card.onclick = () => addToCart(item.id);

            card.innerHTML = `
                <div class="item-header">
                    <h4 class="item-title">${item.name}</h4>
                    <span class="item-price">Rs ${item.price}</span>
                </div>
                <p class="item-desc">${item.description}</p>
            `;
            gridDiv.appendChild(card);
        });

        categoryDiv.appendChild(gridDiv);
        container.appendChild(categoryDiv);
    });

    // Initialize Scroll Animations
    initScrollAnimations();
    bindCursorHover();
}

// ====== SCROLL ANIMATIONS ======
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.menu-card, .location-section').forEach(el => {
        observer.observe(el);
    });
}

// ====== CART LOGIC ======
function addToCart(itemId) {
    const item = window.menuData.find(m => m.id === itemId);
    if (!item) return;

    const existingItem = cart.find(c => c.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCartUI();

    // Visual feedback
    const cartIcon = document.querySelector('.cart-icon-btn');
    cartIcon.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(itemId) {
    cart = cart.filter(c => c.id !== itemId);
    updateCartUI();
}

function updateQuantity(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    const deliveryEl = document.getElementById('cart-delivery');
    const grandTotalEl = document.getElementById('cart-grand-total');
    const checkoutBtn = document.getElementById('proceed-checkout-btn');

    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Update Items display
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
        checkoutBtn.disabled = true;
        subtotalEl.innerText = 'Rs 0';
        deliveryEl.innerText = 'Rs 0';
        grandTotalEl.innerText = 'Rs 0';
        return;
    }

    checkoutBtn.disabled = false;
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Rs ${itemTotal}</p>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fas fa-plus"></i></button>
            </div>
        `;
        cartItemsContainer.appendChild(itemEl);
    });

    const delivery = window.restaurantConfig.deliveryCharges;
    const grandTotal = subtotal + delivery;

    subtotalEl.innerText = `Rs ${subtotal}`;
    deliveryEl.innerText = `Rs ${delivery}`;
    grandTotalEl.innerText = `Rs ${grandTotal}`;

    bindCursorHover();
}

// ====== UI EVENT LISTENERS ======
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Menu
    renderMenu();

    // Elements
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');

    const checkoutModal = document.getElementById('checkout-modal');
    const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');
    const closeCheckoutBtn = document.getElementById('close-checkout-btn');

    // Payment Options Logic
    const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
    const paymentDetailsBox = document.getElementById('payment-details-box');
    const dynamicPaymentInfo = document.getElementById('dynamic-payment-info');

    // Cart Sidebar Toggle
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    }
    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    openCartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', () => {
        closeCart();
        checkoutModal.classList.remove('active');
    });

    // Checkout Modal Toggle
    proceedCheckoutBtn.addEventListener('click', () => {
        closeCart();
        checkoutModal.classList.add('active');
        cartOverlay.classList.add('active'); // Keep overlay
    });

    closeCheckoutBtn.addEventListener('click', () => {
        checkoutModal.classList.remove('active');
        cartOverlay.classList.remove('active');
    });

    // Handle Payment Selection display logic based on data.js config
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const method = e.target.value;
            const config = window.restaurantConfig;

            if (method === 'Cash on Delivery') {
                paymentDetailsBox.style.display = 'none';
            } else {
                paymentDetailsBox.style.display = 'block';

                if (method === 'EasyPaisa') {
                    dynamicPaymentInfo.innerHTML = `
                        <strong>EasyPaisa details:</strong><br>
                        Account Title: ${config.easyPaisa.accountTitle}<br>
                        Account No: ${config.easyPaisa.accountNo}
                    `;
                } else if (method === 'Bank Transfer') {
                    dynamicPaymentInfo.innerHTML = `
                        <strong>Bank details:</strong><br>
                        Bank: ${config.bankAccount.title}<br>
                        Account Title: ${config.bankAccount.accountTitle}<br>
                        Account No: ${config.bankAccount.accountNo}
                    `;
                }
            }
        });
    });

    // ====== WHATSAPP ORDER SUBMISSION ======
    document.getElementById('send-whatsapp-btn').addEventListener('click', () => {
        const name = document.getElementById('cust-name').value;
        const phone = document.getElementById('cust-phone').value;
        const address = document.getElementById('cust-address').value;

        if (!name || !phone || !address) {
            alert("Please fill in all your details (Name, Phone, Address).");
            return;
        }

        const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

        let subtotal = 0;
        let orderText = `*NEW ORDER - ZAIQA-E-SWAT*  🍔🍕\n\n`;
        orderText += `*Customer Details:*\n`;
        orderText += `Name: ${name}\n`;
        orderText += `Phone: ${phone}\n`;
        orderText += `Address: ${address}\n\n`;
        orderText += `*Order Items:*\n`;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            orderText += `${item.quantity}x ${item.name} - Rs ${itemTotal}\n`;
        });

        const delivery = window.restaurantConfig.deliveryCharges;
        const grandTotal = subtotal + delivery;

        orderText += `\nSubtotal: Rs ${subtotal}\n`;
        orderText += `Delivery Charges: Rs ${delivery}\n`;
        orderText += `*Grand Total: Rs ${grandTotal}*\n\n`;
        orderText += `*Payment Method:* ${paymentMethod}\n`;

        if (paymentMethod !== 'Cash on Delivery') {
            orderText += `🔹 _Customer will send screenshot of payment here._\n`;
        }

        // Encode to URL format
        const encodedText = encodeURIComponent(orderText);
        const waNumber = window.restaurantConfig.whatsappNumber;

        // Open WhatsApp
        window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');

        // Reset Cart optionally
        // cart = [];
        // updateCartUI();
        // checkoutModal.classList.remove('active');
        // cartOverlay.classList.remove('active');
    });
});
