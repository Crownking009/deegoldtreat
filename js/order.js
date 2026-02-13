// DEEGOLD TREATS - Order Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // =============================
    // Variables and State
    // =============================
    let selectedLocation = null;
    let cart = [];
    const MINIMUM_ISLAND_ORDER = 30000;
    const WHATSAPP_NUMBER = '234XXXXXXXXXX'; // Replace with actual WhatsApp number
    
    // =============================
    // DOM Elements
    // =============================
    const locationSection = document.querySelector('.location-selection');
    const menuSection = document.querySelector('.menu-section');
    const locationCards = document.querySelectorAll('.location-card');
    const selectLocationBtns = document.querySelectorAll('.select-location-btn');
    const changeLocationBtn = document.querySelector('.change-location-btn');
    const selectedLocationText = document.getElementById('selectedLocationText');
    
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    
    const cartModal = document.getElementById('cartModal');
    const viewCartBtn = document.querySelector('.view-cart-btn');
    const closeModalBtns = document.querySelectorAll('.close-modal-btn');
    const cartItemsList = document.getElementById('cartItems');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotalElement = document.getElementById('cartTotal');
    const minimumOrderWarning = document.getElementById('minimumOrderWarning');
    const proceedToWhatsAppBtn = document.getElementById('proceedToWhatsApp');
    
    const cartStickyBar = document.getElementById('cartStickyBar');
    const cartItemsCount = document.querySelector('.cart-items-count');
    const cartTotal = document.querySelector('.cart-total');
    
    // =============================
    // Location Selection
    // =============================
    selectLocationBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const locationCard = this.closest('.location-card');
            const location = locationCard.dataset.location;
            
            selectLocation(location);
        });
    });
    
    function selectLocation(location) {
        selectedLocation = location;
        
        // Update UI
        locationCards.forEach(card => card.classList.remove('selected'));
        document.querySelector(`[data-location="${location}"]`).classList.add('selected');
        
        // Update selected location text
        if (location === 'mainland') {
            selectedLocationText.textContent = 'Lagos Mainland';
        } else {
            selectedLocationText.textContent = 'Lagos Island';
        }
        
        // Show menu section
        locationSection.style.display = 'none';
        menuSection.style.display = 'block';
        
        // Scroll to menu
        setTimeout(() => {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        
        // Show notification
        showNotification('Location selected! Browse our menu below.', 'success');
    }
    
    if (changeLocationBtn) {
        changeLocationBtn.addEventListener('click', function() {
            locationSection.style.display = 'block';
            menuSection.style.display = 'none';
            
            // Clear cart
            if (cart.length > 0) {
                if (confirm('Changing location will clear your cart. Continue?')) {
                    cart = [];
                    updateCart();
                } else {
                    locationSection.style.display = 'none';
                    menuSection.style.display = 'block';
                }
            }
            
            locationSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // =============================
    // Category Filter
    // =============================
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter menu items
            filterMenuItems(category);
        });
    });
    
    function filterMenuItems(category) {
        menuItems.forEach(item => {
            if (category === 'all') {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                if (item.dataset.category === category) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    }
    
    // =============================
    // Quantity Controls
    // =============================
    menuItems.forEach(menuItem => {
        const minusBtn = menuItem.querySelector('.minus-btn');
        const plusBtn = menuItem.querySelector('.plus-btn');
        const qtyInput = menuItem.querySelector('.qty-input');
        const itemName = menuItem.querySelector('.menu-item-name').textContent;
        const itemPrice = parseInt(menuItem.querySelector('.menu-item-price').textContent.replace(/[₦,]/g, ''));
        
        plusBtn.addEventListener('click', function() {
            let currentQty = parseInt(qtyInput.value);
            currentQty++;
            qtyInput.value = currentQty;
            
            addToCart(itemName, itemPrice, currentQty);
        });
        
        minusBtn.addEventListener('click', function() {
            let currentQty = parseInt(qtyInput.value);
            if (currentQty > 0) {
                currentQty--;
                qtyInput.value = currentQty;
                
                if (currentQty === 0) {
                    removeFromCart(itemName);
                } else {
                    addToCart(itemName, itemPrice, currentQty);
                }
            }
        });
    });
    
    // =============================
    // Cart Management
    // =============================
    function addToCart(name, price, quantity) {
        const existingItem = cart.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity = quantity;
        } else {
            cart.push({ name, price, quantity });
        }
        
        updateCart();
    }
    
    function removeFromCart(name) {
        cart = cart.filter(item => item.name !== name);
        updateCart();
    }
    
    function updateCart() {
        // Calculate totals
        let totalItems = 0;
        let totalPrice = 0;
        
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;
        });
        
        // Update sticky bar
        cartItemsCount.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
        cartTotal.textContent = formatCurrency(totalPrice);
        
        // Update cart modal
        cartSubtotal.textContent = formatCurrency(totalPrice);
        cartTotalElement.textContent = formatCurrency(totalPrice);
        
        // Show/hide empty cart message
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartItemsList.innerHTML = '';
        } else {
            emptyCartMessage.style.display = 'none';
            renderCartItems();
        }
        
        // Check minimum order for Lagos Island
        if (selectedLocation === 'island' && totalPrice < MINIMUM_ISLAND_ORDER) {
            minimumOrderWarning.style.display = 'block';
            proceedToWhatsAppBtn.disabled = true;
            proceedToWhatsAppBtn.style.opacity = '0.5';
            proceedToWhatsAppBtn.style.cursor = 'not-allowed';
        } else {
            minimumOrderWarning.style.display = 'none';
            proceedToWhatsAppBtn.disabled = false;
            proceedToWhatsAppBtn.style.opacity = '1';
            proceedToWhatsAppBtn.style.cursor = 'pointer';
        }
        
        // Show/hide sticky bar based on cart
        if (totalItems > 0) {
            cartStickyBar.classList.add('show');
        } else {
            cartStickyBar.classList.remove('show');
        }
    }
    
    function renderCartItems() {
        cartItemsList.innerHTML = '';
        
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">${formatCurrency(item.price)} × ${item.quantity}</p>
                </div>
                <div class="cart-item-total">
                    ${formatCurrency(item.price * item.quantity)}
                </div>
                <button class="cart-item-remove" data-name="${item.name}">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            cartItemsList.appendChild(cartItem);
        });
        
        // Add remove listeners
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const itemName = this.dataset.name;
                removeFromCart(itemName);
                
                // Reset quantity input in menu
                menuItems.forEach(menuItem => {
                    const name = menuItem.querySelector('.menu-item-name').textContent;
                    if (name === itemName) {
                        menuItem.querySelector('.qty-input').value = 0;
                    }
                });
            });
        });
    }
    
    // =============================
    // Cart Modal
    // =============================
    if (viewCartBtn) {
        viewCartBtn.addEventListener('click', function() {
            cartModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }
    
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });
    
    // Close modal when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // =============================
    // WhatsApp Integration
    // =============================
    if (proceedToWhatsAppBtn) {
        proceedToWhatsAppBtn.addEventListener('click', function() {
            if (this.disabled) return;
            
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            // Format order message
            let message = `*New Order from DEEGOLD TREATS*\n\n`;
            message += `*Location:* ${selectedLocation === 'mainland' ? 'Lagos Mainland' : 'Lagos Island'}\n\n`;
            message += `*Order Details:*\n`;
            message += `${'─'.repeat(30)}\n`;
            
            let totalPrice = 0;
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                message += `${item.name}\n`;
                message += `Qty: ${item.quantity} × ${formatCurrency(item.price)} = ${formatCurrency(itemTotal)}\n\n`;
            });
            
            message += `${'─'.repeat(30)}\n`;
            message += `*Total: ${formatCurrency(totalPrice)}*\n\n`;
            message += `Please confirm availability and delivery time. Thank you!`;
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
            
            // Open WhatsApp
            window.open(whatsappURL, '_blank');
            
            showNotification('Redirecting to WhatsApp...', 'success');
        });
    }
    
    // =============================
    // Utility Functions
    // =============================
    function formatCurrency(amount) {
        return '₦' + amount.toLocaleString('en-NG');
    }
    
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'linear-gradient(135deg, #6B2C91, #9B59B6)' : 'linear-gradient(135deg, #FFB6C1, #FF8FA3)'};
            color: white;
            padding: 20px 30px;
            border-radius: 50px;
            box-shadow: 0 4px 15px rgba(107, 44, 145, 0.3);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.5s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 4000);
    }
    
    // =============================
    // Scroll Effects for Sticky Cart Bar
    // =============================
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 300 && cart.length > 0) {
            cartStickyBar.style.transform = 'translateY(0)';
        } else {
            cartStickyBar.style.transform = 'translateY(-100px)';
        }
        
        lastScroll = currentScroll;
    });
    
    // =============================
    // Initial Setup
    // =============================
    updateCart();
});