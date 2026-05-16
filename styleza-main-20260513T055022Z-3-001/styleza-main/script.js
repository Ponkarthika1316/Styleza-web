const API = {
    base: 'php/',
    getProducts: 'get_products.php',
    updateProduct: 'update_product.php',
    addToCart: 'add_to_cart.php',
    getCart: 'get_cart.php',
    removeFromCart: 'remove_from_cart.php',
    placeOrder: 'place_order.php',
    getOrders: 'get_orders.php',
    login: 'login.php',
    register: 'register.php',
    wishlist: 'wishlist.php',
    search: 'get_products.php'
};

let user = JSON.parse(localStorage.getItem('styleza_user') || 'null');

function api(endpoint, params = {}, method = 'GET') {
    const url = API.base + endpoint;
    const options = { method, headers: { 'Content-Type': 'application/json' } };

    if (method === 'GET') {
        const qs = new URLSearchParams(params).toString();
        return fetch(qs ? url + '?' + qs : url);
    }

    options.body = JSON.stringify(params);
    return fetch(url, options);
}

function showToast(msg, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function getUserId() {
    return user ? user.id : null;
}

function requireUser() {
    if (!user) {
        showToast('Please login first', 'error');
        return false;
    }
    return true;
}

document.addEventListener('click', function (e) {
    const cartBtn = e.target.closest('.cart-btn');
    if (cartBtn) {
        e.preventDefault();
        if (!requireUser()) return;
        const card = cartBtn.closest('.card');
        const name = card.querySelector('h4').textContent;
        const priceText = card.querySelector('.price, p:not(.sizes)')?.textContent || '0';
        const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
        const productId = getProductId(name, price);
        const size = card.querySelector('.size-select')?.value || null;

        api('add_to_cart.php', { user_id: getUserId(), product_id: productId, size }, 'POST').then(r => r.json()).then(data => {
            if (data.success) showToast('Added to cart!');
            else showToast(data.error || 'Failed', 'error');
            updateCartCount();
        });
        return;
    }

    const buyBtn = e.target.closest('.buy-btn');
    if (buyBtn) {
        e.preventDefault();
        if (!requireUser()) return;
        const card = buyBtn.closest('.card');
        const name = card.querySelector('h4').textContent;
        const priceText = card.querySelector('.price, p:not(.sizes)')?.textContent || '0';
        const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
        const productId = getProductId(name, price);
        const size = card.querySelector('.size-select')?.value || null;

        api('add_to_cart.php', { user_id: getUserId(), product_id: productId, size }, 'POST').then(r => r.json()).then(() => {
            api('place_order.php', { user_id: getUserId() }, 'POST').then(r => r.json()).then(data => {
                if (data.success) {
                    showToast('Order placed successfully!');
                    updateCartCount();
                } else {
                    showToast(data.error || 'Order failed', 'error');
                }
            });
        });
        return;
    }

    const wishlistHeart = e.target.closest('.wishlist i, .fa-heart');
    if (wishlistHeart && !wishlistHeart.closest('.nav-icons')) {
        e.preventDefault();
        if (!requireUser()) return;
        const card = wishlistHeart.closest('.card');
        if (!card) return;
        const name = card.querySelector('h4').textContent;
        const priceText = card.querySelector('.price, p:not(.sizes)')?.textContent || '0';
        const price = parseInt(priceText.replace(/[^0-9]/g, '')) || 0;
        const productId = getProductId(name, price);
        const isActive = wishlistHeart.classList.contains('fa-solid');

        if (isActive) {
            api('wishlist.php', { user_id: getUserId(), product_id: productId }, 'DELETE').then(r => r.json()).then(data => {
                if (data.success) {
                    wishlistHeart.classList.replace('fa-solid', 'fa-regular');
                    showToast('Removed from wishlist');
                }
            });
        } else {
            api('wishlist.php', { user_id: getUserId(), product_id: productId }, 'POST').then(r => r.json()).then(data => {
                if (data.success) {
                    wishlistHeart.classList.replace('fa-regular', 'fa-solid');
                    wishlistHeart.style.color = '#ff3f6c';
                    showToast('Added to wishlist!');
                }
            });
        }
        return;
    }
});

function getProductId(name, price) {
    const map = {
        'Printed T-Shirt': 1, 'Women Dress': 2, 'Kids Wear': 3, 'Traditional Wear': 4,
        'Women Summer Dress': 5, 'Traditional Kurti': 6, 'Stylish Crop Top': 7,
        'Peplum Top': 8, 'Women Jeans': 9, 'Women Hoodie': 10, 'Casual Shirt': 11,
        'Men Hoodie': 12, 'Stylish Lehenga': 13, 'Elegant Saree': 14, 'Stylish Anarkali': 15,
        'Matte Lipstick': 16, 'Volume Mascara': 17, 'Face Primer': 18, 'Compact Powder': 19,
        'Luxury Perfume': 20, 'Makeup Pouch': 21, 'BB Cream': 22, 'Lip Liner': 23,
        'Moisturizing Cream': 24, 'SPF Sunscreen': 25, 'ELF Beauty Kit': 26,
        'Decorative Candle': 27, 'Modern Wall Clock': 28, 'Decor Doll': 29,
        'Wooden Key Holder': 30, 'Decor Light': 31, 'Designer Mirror': 32,
        'Decor Pots': 33, 'Wall Decor Frame': 34, 'Wooden Decor Set': 35,
        'Crocs Sandals': 36, 'Cut Shoes': 37, 'Flip Flops': 38, 'Stylish Heels': 39,
        'Men Formal Shoes': 40, 'Men Sandals': 41, 'Men Casual Shoes': 42,
        'Pencil Heels': 43, 'Comfort Slippers': 44, 'Women Casual Shoes': 45,
        'Hand Bag': 46, 'Bow Phone Case': 47, 'Bracelet': 48, 'Gold Chain': 49,
        'Clutch Bag': 50, 'Stylish Earrings': 51, 'Flower Hair Clip': 52,
        'Traditional Jumka': 53, 'Key Chain': 54, 'Designer Phone Case': 55,
        'Finger Ring': 56, 'Hair Scrunches': 57, 'Classic Watch': 58
    };
    return map[name] || Math.abs(name.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % 100 + 1;
}

function updateCartCount() {
    const userId = getUserId();
    if (!userId) return;
    api('get_cart.php', { user_id: userId }).then(r => r.json()).then(data => {
        const count = data.items ? data.items.reduce((s, i) => s + i.quantity, 0) : 0;
        const icon = document.querySelector('.fa-bag-shopping');
        if (icon) {
            let badge = icon.parentElement.querySelector('.cart-badge');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'cart-badge';
                icon.parentElement.style.position = 'relative';
                icon.parentElement.appendChild(badge);
            }
            badge.textContent = count > 9 ? '9+' : count;
            badge.style.display = count > 0 ? 'flex' : 'none';
        }
    });
}

const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', function () {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const q = this.value.trim();
            if (q.length > 1) {
                api('get_products.php', { search: q }).then(r => r.json()).then(products => {
                    renderSearchResults(products, q);
                });
            } else {
                const box = document.querySelector('.search-results');
                if (box) box.remove();
            }
        }, 300);
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.search-box')) {
            const box = document.querySelector('.search-results');
            if (box) box.remove();
        }
    });
}

function renderSearchResults(products, query) {
    let box = document.querySelector('.search-results');
    if (!box) {
        box = document.createElement('div');
        box.className = 'search-results';
        document.querySelector('.search-box').appendChild(box);
    }
    if (products.length === 0) {
        box.innerHTML = '<div class="search-result-item">No products found</div>';
        return;
    }
    box.innerHTML = products.map(p => `
        <div class="search-result-item" data-id="${p.id}">
            <img src="${p.image}" alt="${p.name}" style="width:40px;height:40px;object-fit:cover;border-radius:4px;">
            <span>${p.name} - ₹${p.price}</span>
        </div>
    `).join('');
}

let pageCart = null;

function renderCartPage() {
    const container = document.querySelector('.cart-items');
    if (!container) return;
    const userId = getUserId();
    if (!userId) {
        container.innerHTML = '<p style="text-align:center;padding:40px;">Please login to view your cart.</p>';
        return;
    }
    api('get_cart.php', { user_id: userId }).then(r => r.json()).then(data => {
        pageCart = data;
        if (!data.items || data.items.length === 0) {
            container.innerHTML = '<p style="text-align:center;padding:40px;">Your cart is empty.</p>';
            return;
        }
        let html = '';
        data.items.forEach(item => {
            html += `
                <div class="cart-item" data-cart-id="${item.cart_id}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        ${item.size ? `<p class="cart-size">Size: ${item.size}</p>` : ''}
                        <p class="cart-price">₹${item.price}</p>
                    </div>
                    <div class="cart-qty">
                        <button class="qty-btn" data-action="dec">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" data-action="inc">+</button>
                    </div>
                    <p class="cart-item-total">₹${item.total_price}</p>
                    <button class="cart-remove" data-cart-id="${item.cart_id}"><i class="fa-regular fa-trash-can"></i></button>
                </div>
            `;
        });
        container.innerHTML = html;
        document.querySelector('.cart-total-amount').textContent = '₹' + data.total;
    });
}

document.addEventListener('click', function (e) {
    const removeBtn = e.target.closest('.cart-remove');
    if (removeBtn) {
        const cartId = removeBtn.dataset.cartId;
        api('remove_from_cart.php', { cart_id: parseInt(cartId), user_id: getUserId() }, 'POST').then(r => r.json()).then(data => {
            if (data.success) {
                renderCartPage();
                updateCartCount();
                showToast('Item removed');
            }
        });
        return;
    }

    const qtyBtn = e.target.closest('.qty-btn');
    if (qtyBtn && pageCart) {
        const cartItem = qtyBtn.closest('.cart-item');
        const cartId = parseInt(cartItem.dataset.cartId);
        const action = qtyBtn.dataset.action;
        const item = pageCart.items.find(i => i.cart_id == cartId);
        if (!item) return;
        const newQty = action === 'inc' ? item.quantity + 1 : Math.max(1, item.quantity - 1);
        api('add_to_cart.php', { user_id: getUserId(), product_id: item.product_id, quantity: newQty - item.quantity, size: item.size }, 'POST').then(r => r.json()).then(() => {
            renderCartPage();
            updateCartCount();
        });
        return;
    }

    const checkoutBtn = e.target.closest('.checkout-btn');
    if (checkoutBtn) {
        e.preventDefault();
        if (!requireUser()) return;
        api('place_order.php', { user_id: getUserId() }, 'POST').then(r => r.json()).then(data => {
            if (data.success) {
                showToast('Order placed successfully!');
                renderCartPage();
                updateCartCount();
            } else {
                showToast(data.error || 'Checkout failed', 'error');
            }
        });
        return;
    }
});

function showAuthModal(mode = 'login') {
    let modal = document.querySelector('.auth-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.className = 'auth-modal';
        modal.innerHTML = `
            <div class="auth-modal-content">
                <span class="auth-close">&times;</span>
                <h2 id="auth-title">Login</h2>
                <div id="auth-name-field" style="display:none;">
                    <input type="text" id="auth-name" placeholder="Full Name" required>
                </div>
                <input type="email" id="auth-email" placeholder="Email" required>
                <input type="password" id="auth-password" placeholder="Password" required>
                <button id="auth-submit">Login</button>
                <p id="auth-toggle">
                    Don't have an account? <a href="#">Sign Up</a>
                </p>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('.auth-close').addEventListener('click', () => modal.remove());
        modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });

        modal.querySelector('#auth-toggle a').addEventListener('click', e => {
            e.preventDefault();
            const isLogin = modal.querySelector('#auth-title').textContent === 'Login';
            modal.querySelector('#auth-title').textContent = isLogin ? 'Sign Up' : 'Login';
            modal.querySelector('#auth-name-field').style.display = isLogin ? 'block' : 'none';
            modal.querySelector('#auth-submit').textContent = isLogin ? 'Sign Up' : 'Login';
            modal.querySelector('#auth-toggle').innerHTML = isLogin
                ? 'Already have an account? <a href="#">Login</a>'
                : 'Don\'t have an account? <a href="#">Sign Up</a>';
        });

        modal.querySelector('#auth-submit').addEventListener('click', async () => {
            const isLogin = modal.querySelector('#auth-title').textContent === 'Login';
            const name = modal.querySelector('#auth-name')?.value?.trim();
            const email = modal.querySelector('#auth-email').value.trim();
            const password = modal.querySelector('#auth-password').value;

            if (!email || !password || (!isLogin && !name)) {
                showToast('Please fill all fields', 'error');
                return;
            }

            const endpoint = isLogin ? 'login.php' : 'register.php';
            const body = isLogin ? { email, password } : { name, email, password };

            try {
                const res = await api(endpoint, body, 'POST');
                const data = await res.json();
                if (data.success) {
                    if (isLogin) {
                        user = data.user;
                        localStorage.setItem('styleza_user', JSON.stringify(user));
                        showToast('Logged in as ' + user.name);
                        modal.remove();
                        updateCartCount();
                        updateAuthUI();
                    } else {
                        showToast('Registration successful! Please login.');
                        modal.querySelector('#auth-title').textContent = 'Login';
                        modal.querySelector('#auth-name-field').style.display = 'none';
                        modal.querySelector('#auth-submit').textContent = 'Login';
                        modal.querySelector('#auth-toggle').innerHTML = 'Don\'t have an account? <a href="#">Sign Up</a>';
                    }
                } else {
                    showToast(data.error || 'Authentication failed', 'error');
                }
            } catch {
                showToast('Connection error', 'error');
            }
        });
    }
    modal.style.display = 'flex';
}

document.querySelector('.fa-user')?.addEventListener('click', () => {
    if (user) {
        if (confirm(`Logged in as ${user.name}\nClick OK to logout.`)) {
            user = null;
            localStorage.removeItem('styleza_user');
            showToast('Logged out');
            updateAuthUI();
        }
    } else {
        showAuthModal('login');
    }
});

function updateAuthUI() {
    const userIcon = document.querySelector('.fa-user');
    if (userIcon && user) {
        userIcon.style.color = '#6a1b9a';
    } else if (userIcon) {
        userIcon.style.color = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    updateAuthUI();
    if (document.querySelector('.cart-items')) renderCartPage();
    if (document.querySelector('.orders-container')) renderOrdersPage();
    if (document.querySelector('.admin-page')) initAdminPage();
});

function renderAdminProducts() {
    const container = document.querySelector('.admin-products-body');
    if (!container) return;
    api('get_products.php').then(r => r.json()).then(products => {
        if (!Array.isArray(products) || products.length === 0) {
            container.innerHTML = '<tr><td colspan="6">No products found.</td></tr>';
            return;
        }
        container.innerHTML = products.map(product => `
            <tr data-id="${product.id}">
                <td>${product.id}</td>
                <td>${product.name}</td>
                <td>₹${product.price}</td>
                <td>${product.category_name || 'Unknown'}</td>
                <td>${product.sizes || '-'}</td>
                <td>
                    <button class="admin-edit-btn" data-id="${product.id}">Edit</button>
                </td>
            </tr>
        `).join('');
    });
}

function showAdminForm(product) {
    if (!product) return;
    const form = document.querySelector('.admin-form');
    if (!form) return;
    form.style.display = 'block';
    form.querySelector('#admin-product-id').value = product.id;
    form.querySelector('#admin-product-name').value = product.name;
    form.querySelector('#admin-product-price').value = product.price;
    form.querySelector('#admin-product-image').value = product.image;
    form.querySelector('#admin-product-sizes').value = product.sizes || '';
    form.querySelector('.admin-form-title').textContent = `Edit product #${product.id}`;
}

function resetAdminForm() {
    const form = document.querySelector('.admin-form');
    if (!form) return;
    form.style.display = 'none';
    form.querySelector('#admin-product-id').value = '';
    form.querySelector('#admin-product-name').value = '';
    form.querySelector('#admin-product-price').value = '';
    form.querySelector('#admin-product-image').value = '';
    form.querySelector('#admin-product-sizes').value = '';
}

function initAdminPage() {
    if (!document.querySelector('.admin-page')) return;
    renderAdminProducts();
    const form = document.querySelector('#admin-product-form');
    form?.addEventListener('submit', function (event) {
        event.preventDefault();
        const productId = parseInt(this.querySelector('#admin-product-id').value, 10);
        const name = this.querySelector('#admin-product-name').value.trim();
        const price = this.querySelector('#admin-product-price').value.trim();
        const image = this.querySelector('#admin-product-image').value.trim();
        const sizes = this.querySelector('#admin-product-sizes').value.trim();

        if (!productId || !name || !price || isNaN(Number(price))) {
            showToast('Please fill valid product name and price', 'error');
            return;
        }

        api('update_product.php', { product_id: productId, name, price: Number(price), image, sizes }, 'POST')
            .then(r => r.json())
            .then(data => {
                if (data.success) {
                    showToast('Product updated successfully');
                    renderAdminProducts();
                    resetAdminForm();
                } else {
                    showToast(data.error || 'Update failed', 'error');
                }
            })
            .catch(() => showToast('Update failed', 'error'));
    });
}

function handleAdminClicks(e) {
    const editBtn = e.target.closest('.admin-edit-btn');
    if (editBtn) {
        const row = editBtn.closest('tr');
        const productId = row?.dataset?.id;
        if (!productId) return;
        api('get_products.php', { id: productId }).then(r => r.json()).then(product => {
            if (product && !product.error) showAdminForm(product);
            else showToast('Unable to load product', 'error');
        });
    }
}

document.addEventListener('click', handleAdminClicks);

function renderOrdersPage() {
    const container = document.querySelector('.orders-container');
    if (!container) return;
    const userId = getUserId();
    if (!userId) {
        container.innerHTML = '<p style="text-align:center;padding:40px;">Please login to view your orders.</p>';
        return;
    }
    api('get_orders.php', { user_id: userId }).then(r => r.json()).then(orders => {
        if (!orders.length) {
            container.innerHTML = '<p style="text-align:center;padding:40px;">No orders yet.</p>';
            return;
        }
        container.innerHTML = orders.map(order => `
            <div class="order-card">
                <div class="order-header">
                    <span>Order #${order.id}</span>
                    <span>${new Date(order.created_at).toLocaleDateString()}</span>
                    <span class="order-status">${order.status}</span>
                    <span>₹${order.total}</span>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <img src="${item.image}" alt="${item.name}">
                            <span>${item.name} x${item.quantity}</span>
                            <span>₹${item.price}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    });
}
