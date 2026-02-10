// ===== Cake Data from Price List =====
const cakesData = [
    // Regular Cakes
    { name: 'Passion Cake', category: 'regular' },
    { name: 'White Forest', category: 'regular' },
    { name: 'Black Forest', category: 'regular' },
    { name: 'Amrsulala Cake', category: 'regular' },
    { name: 'Blueberry', category: 'regular' },
    { name: 'Raspberry', category: 'regular' },
    { name: 'Tiramisu', category: 'regular' },
    // Basic Flavours
    { name: 'Vanilla', category: 'basic' },
    { name: 'Marble', category: 'basic' },
    { name: 'Strawberry', category: 'basic' },
    { name: 'Caramel', category: 'basic' },
    // Chocolate Cakes
    { name: 'Chocolate', category: 'chocolate' },
    { name: 'Chocolate Orange', category: 'chocolate' },
    { name: 'Chocolate Fudge', category: 'chocolate' },
    // Special Cakes
    { name: 'Rainbow Cake', category: 'special' },
    { name: 'Bubble Gum', category: 'special' },
    { name: 'Dream C. Caramel', category: 'special' }
];

const cakeSizes = ['0.5KG', '1KG', '1.5KG', '2KG', '2.5KG', '3KG', '3.5KG', '4KG', '4.5KG', '5KG'];

// Initialize dropdown options on page load
function initializeCakeDropdowns() {
    const cakeTypeSelect = document.getElementById('cake-type');
    const cakeSizeSelect = document.getElementById('cake-size');

    // Populate cake types
    if (cakeTypeSelect) {
        cakesData.forEach(cake => {
            const option = document.createElement('option');
            option.value = cake.name;
            option.textContent = cake.name;
            option.dataset.category = cake.category;
            cakeTypeSelect.appendChild(option);
        });
    }

    // Populate cake sizes
    if (cakeSizeSelect) {
        cakeSizes.forEach(size => {
            const option = document.createElement('option');
            option.value = size;
            option.textContent = size;
            cakeSizeSelect.appendChild(option);
        });
    }
}

// Function to open order modal with pre-selected cake
function openOrderModalWithCake(cakeName) {
    openOrderModal();
    const cakeTypeSelect = document.getElementById('cake-type');
    if (cakeTypeSelect) {
        cakeTypeSelect.value = cakeName;
    }
}

// ===== Modal Functions =====
function openOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    // Reset form when closing
    document.querySelector('.order-form').reset();
    clearAllMessages();
}

// Close modal when clicking outside the modal content
window.onclick = function(event) {
    const modal = document.getElementById('orderModal');
    if (event.target === modal) {
        closeOrderModal();
    }
}

// ===== Notification Functions =====
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : '⚠️'}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>
    `;
    
    document.body.appendChild(notification);

    // Auto-remove success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }
}

function clearAllMessages() {
    const notifications = document.querySelectorAll('.notification');
    notifications.forEach(notif => notif.remove());
}

// ===== Form Validation & Submission =====
function validateOrderForm() {
    clearAllMessages();

    // Get form values
    const fullName = document.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = document.querySelector('input[placeholder="Email Address"]').value.trim();
    const phone = document.querySelector('input[placeholder="Phone Number"]').value.trim();
    const cakeType = document.getElementById('cake-type').value;
    const cakeSize = document.getElementById('cake-size').value;
    const deliveryDate = document.getElementById('delivery-date').value;
    const delivery = document.querySelector('input[name="delivery"]:checked');

    let errors = [];

    // Validate required fields
    if (!fullName) {
        errors.push('Full Name is required');
    }

    if (!email) {
        errors.push('Email Address is required');
    } else if (!isValidEmail(email)) {
        errors.push('Please enter a valid email address');
    }

    if (!phone) {
        errors.push('Phone Number is required');
    }

    if (!cakeType) {
        errors.push('Please select a Cake Type');
    }

    if (!cakeSize) {
        errors.push('Please select a Cake Size');
    }

    if (!deliveryDate) {
        errors.push('Delivery Date is required');
    } else if (!isValidDate(deliveryDate)) {
        errors.push('Please select a future delivery date');
    }

    if (!delivery) {
        errors.push('Please select a Delivery Option (Pickup or Delivery)');
    }

    // Show errors if any
    if (errors.length > 0) {
        showWarningMessage(errors);
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidDate(dateString) {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
}

function showWarningMessage(errors) {
    // Create warning container
    const warningContainer = document.createElement('div');
    warningContainer.className = 'warning-container';
    
    let warningHTML = `
        <div class="warning-box">
            <div class="warning-header">
                <span class="warning-icon">⚠️</span>
                <h3>Please Complete All Required Fields</h3>
            </div>
            <div class="warning-list">
    `;

    errors.forEach(error => {
        warningHTML += `<div class="warning-item">❌ ${error}</div>`;
    });

    warningHTML += `
            </div>
            <button class="warning-close-btn" onclick="document.querySelector('.warning-container').remove()">Close</button>
        </div>
    `;

    warningContainer.innerHTML = warningHTML;
    
    const modal = document.getElementById('orderModal');
    const formSection = modal.querySelector('.order-form');
    formSection.parentElement.insertBefore(warningContainer, formSection);
}

function submitOrder(event) {
    event.preventDefault();

    // Validate form
    if (!validateOrderForm()) {
        return;
    }

    // Get all form data
    const fullName = document.querySelector('input[placeholder="Full Name"]').value.trim();
    const email = document.querySelector('input[placeholder="Email Address"]').value.trim();
    const phone = document.querySelector('input[placeholder="Phone Number"]').value.trim();
    const cakeType = document.getElementById('cake-type').value;
    const cakeSize = document.getElementById('cake-size').value;
    const deliveryDate = document.getElementById('delivery-date').value;
    const specialRequests = document.getElementById('special-requests').value.trim();
    const delivery = document.querySelector('input[name="delivery"]:checked').value;

    // Create order object
    const order = {
        id: generateOrderId(),
        customerName: fullName,
        email: email,
        phone: phone,
        cakeType: cakeType,
        cakeSize: cakeSize,
        deliveryDate: deliveryDate,
        specialRequests: specialRequests || 'None',
        deliveryMethod: delivery,
        orderDate: new Date().toLocaleDateString(),
        orderTime: new Date().toLocaleTimeString(),
        read: false
    };

    // Save to localStorage and notify
    if (typeof saveOrderAndNotify === 'function') {
        saveOrderAndNotify(order);
    } else {
        saveOrder(order);
        if (typeof updateAdminNotifications === 'function') updateAdminNotifications();
    }

    // Show success message
    showOrderSuccessModal(order);
}

function generateOrderId() {
    return 'ORD-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
}

function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem('meltedCakesOrders') || '[]');
    orders.push(order);
    localStorage.setItem('meltedCakesOrders', JSON.stringify(orders));
}

// Wrap to send webhook when an order is saved
function saveOrderAndNotify(order) {
    saveOrder(order);
    // Try webhook (async) and update admin badge
    sendWebhookNotification(order, 'order');
    if (typeof updateAdminNotifications === 'function') updateAdminNotifications();
}

function showOrderSuccessModal(order) {
    const modal = document.getElementById('orderModal');
    const modalContent = modal.querySelector('.modal-content');
    
    // Hide the form
    document.querySelector('.order-form').style.display = 'none';
    
    // Create success message
    const successHTML = `
        <div class="success-container">
            <div class="success-box">
                <div class="success-icon">✅</div>
                <h2>Order Placed Successfully!</h2>
                <p class="success-message">Thank you for your order!</p>
                
                <div class="order-summary">
                    <h3>Order Details</h3>
                    <div class="summary-item">
                        <span class="summary-label">Order ID:</span>
                        <span class="summary-value">${order.id}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Customer Name:</span>
                        <span class="summary-value">${order.customerName}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Cake Type:</span>
                        <span class="summary-value">${order.cakeType}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Cake Size:</span>
                        <span class="summary-value">${order.cakeSize}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Delivery Date:</span>
                        <span class="summary-value">${new Date(order.deliveryDate).toLocaleDateString()}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Delivery Method:</span>
                        <span class="summary-value">${order.deliveryMethod === 'pickup' ? 'Pickup' : 'Delivery'}</span>
                    </div>
                    <div class="summary-item">
                        <span class="summary-label">Order Placed:</span>
                        <span class="summary-value">${order.orderDate} at ${order.orderTime}</span>
                    </div>
                </div>
                
                <div class="success-message-text">
                    <p>📧 A confirmation email has been sent to <strong>${order.email}</strong></p>
                    <p>📞 We will contact you at <strong>${order.phone}</strong> to confirm your order details</p>
                    <p>⏰ Expected response time: within 24 hours</p>
                </div>
                
                <div class="success-buttons">
                    <button class="success-btn" onclick="location.href='#contact'">Contact Us</button>
                    <button class="close-success-btn" onclick="closeOrderModal()">Close</button>
                </div>
            </div>
        </div>
    `;
    
    // Insert success message before the form
    const form = modal.querySelector('.order-form');
    const successDiv = document.createElement('div');
    successDiv.innerHTML = successHTML;
    form.parentElement.insertBefore(successDiv, form);
}

// ===== Page Navigation Functions =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== Menu Filtering Functions =====
function filterMenu(category) {
    const allItems = document.querySelectorAll('[data-category]');
    
    allItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// ===== Cake Filtering by Category =====
function filterByCategory(category) {
    const rows = document.querySelectorAll('table tbody tr');
    
    rows.forEach(row => {
        if (category === 'all') {
            row.style.display = '';
        } else if (row.getAttribute('data-category') === category) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// ===== Cake Search Functionality =====
function filterCakes() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll('table tbody tr');
    
    rows.forEach(row => {
        const cakeName = row.querySelector('td')?.textContent.toLowerCase() || '';
        
        if (cakeName.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Add real-time search listener and admin bindings
document.addEventListener('DOMContentLoaded', function() {
    // Initialize cake dropdowns
    initializeCakeDropdowns();

    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterCakes);
    }

    // Add order form submission listener
    const orderForm = document.querySelector('.order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', submitOrder);
    }

    // Add contact form submission listener (save messages to localStorage)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[placeholder="Your Full Name"]')?.value.trim() || '';
            const email = this.querySelector('input[placeholder="Your Email Address"]')?.value.trim() || '';
            const subject = this.querySelector('input[placeholder="Subject of Message"]')?.value.trim() || '';
            const messageText = this.querySelector('textarea[placeholder="Your Message..."]')?.value.trim() || '';

            const msgObj = {
                id: 'MSG-' + Date.now() + '-' + Math.floor(Math.random()*1000),
                name: name,
                email: email,
                subject: subject,
                message: messageText,
                date: new Date().toLocaleString(),
                read: false
            };

            let messages = JSON.parse(localStorage.getItem('meltedCakesMessages') || '[]');
            messages.push(msgObj);
            localStorage.setItem('meltedCakesMessages', JSON.stringify(messages));

            // Notify webhook if configured
            sendWebhookNotification(msgObj, 'message');

            showNotification('Message received. We will respond shortly.', 'success');
            this.reset();

            if (typeof updateAdminNotifications === 'function') updateAdminNotifications();
        });
    }

    // Admin button binding
    const adminBtn = document.getElementById('admin-btn');
    if (adminBtn) adminBtn.addEventListener('click', openAdminModal);

    // Update notification badge on load
    if (typeof updateAdminNotifications === 'function') updateAdminNotifications();
});

/* ===== Admin Panel & Notifications ===== */
function updateAdminNotifications() {
    const orders = JSON.parse(localStorage.getItem('meltedCakesOrders') || '[]');
    const messages = JSON.parse(localStorage.getItem('meltedCakesMessages') || '[]');
    const unreadOrders = orders.filter(o => !o.read).length;
    const unreadMessages = messages.filter(m => !m.read).length;
    const total = unreadOrders + unreadMessages;
    const badge = document.getElementById('admin-badge');
    if (badge) {
        badge.textContent = total;
        badge.style.display = total > 0 ? 'inline-block' : 'none';
    }
}

function openAdminModal() {
    let modal = document.getElementById('adminModal');
    if (!modal) {
        renderAdminModal();
        modal = document.getElementById('adminModal');
    }
    // Always require fresh authentication: clear any previous session and show login
    sessionStorage.removeItem('meltedCakesAdminAuth');
    sessionStorage.removeItem('meltedCakesAdminToken');
    showLoginModal();
}

function closeAdminModal() {
    const modal = document.getElementById('adminModal');
    if (modal) modal.style.display = 'none';
}

function renderAdminModal() {
    const modalHtml = `
        <div class="admin-modal-content">
            <button class="admin-modal-close" onclick="closeAdminModal()">✕</button>
            <h2>Admin Panel</h2>
            <div class="admin-controls">
                <button class="admin-export" onclick="exportOrdersCSV()">Export Orders CSV</button>
                <button class="admin-export" onclick="exportMessagesCSV()">Export Messages CSV</button>
                <label class="admin-setting">Webhook URL: <input id="admin-webhook" type="text" placeholder="https://your-webhook.example/notify"></label>
                <label class="admin-setting">Backend URL: <input id="admin-backend" type="text" placeholder="http://127.0.0.1:3000"></label>
                <label class="admin-setting">Local Admin Password: <input id="admin-local-pass" type="password" placeholder="(only used if no backend)"></label>
                <button class="admin-save" onclick="saveAdminSettings()">Save Settings</button>
            </div>
            <div class="admin-tabs">
                <button class="admin-tab-btn" onclick="renderAdminTab('orders')">Orders</button>
                <button class="admin-tab-btn" onclick="renderAdminTab('messages')">Messages</button>
            </div>
            <div id="admin-list" class="admin-list"></div>
        </div>
    `;
    const container = document.createElement('div');
    container.id = 'adminModal';
    container.className = 'admin-modal';
    container.style.display = 'none';
    container.innerHTML = modalHtml;
    document.body.appendChild(container);

    // Populate inputs from saved settings
    const saved = localStorage.getItem('meltedCakesAdminSettings');
    if (saved) {
        try {
            const cfg = JSON.parse(saved);
            const el = document.getElementById('admin-webhook');
            if (el && cfg.webhook) el.value = cfg.webhook;
            const be = document.getElementById('admin-backend');
            if (be && cfg.backend) be.value = cfg.backend;
            const lp = document.getElementById('admin-local-pass');
            if (lp && cfg.adminPassword) lp.value = cfg.adminPassword;
        } catch(e){}
    }
}

function saveAdminSettings() {
    const webhook = document.getElementById('admin-webhook')?.value.trim() || '';
    const backend = document.getElementById('admin-backend')?.value.trim() || '';
    const localPass = document.getElementById('admin-local-pass')?.value || '';
    const cfg = { webhook, backend };
    if (localPass) cfg.adminPassword = localPass;
    localStorage.setItem('meltedCakesAdminSettings', JSON.stringify(cfg));
    showNotification('Admin settings saved.', 'success');
}

async function changeAdminPassword() {
    const newPass = document.getElementById('admin-new-pass')?.value || '';
    if (!newPass) { showNotification('Enter a new password', 'warning'); return; }
    const cfg = JSON.parse(localStorage.getItem('meltedCakesAdminSettings') || '{}');
    if (cfg.backend) {
        // attempt backend password change
        const token = sessionStorage.getItem('meltedCakesAdminToken');
        if (!token) { showNotification('Log in to backend first', 'warning'); return; }
        try {
            const res = await fetch(cfg.backend.replace(/\/$/, '') + '/admin/change-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
                body: JSON.stringify({ newPassword: newPass })
            });
            if (res.ok) {
                showNotification('Password changed on server', 'success');
            } else {
                showNotification('Failed to change server password', 'warning');
            }
        } catch (e) {
            showNotification('Error contacting backend', 'warning');
        }
    } else {
        // Save locally
        const settings = JSON.parse(localStorage.getItem('meltedCakesAdminSettings') || '{}');
        settings.adminPassword = newPass;
        localStorage.setItem('meltedCakesAdminSettings', JSON.stringify(settings));
        showNotification('Local admin password updated', 'success');
    }
}

/* ===== CSV Export ===== */
function exportToCSV(rows, filename) {
    if (!rows || rows.length === 0) { showNotification('No data to export.', 'warning'); return; }
    const header = Object.keys(rows[0]);
    const csv = [header.join(',')].concat(rows.map(r => header.map(h => `"${(r[h]!==undefined?r[h]:'').toString().replace(/"/g,'""')}"`).join(','))).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}

function exportOrdersCSV() {
    const orders = JSON.parse(localStorage.getItem('meltedCakesOrders') || '[]');
    if (!orders.length) { showNotification('No orders to export.', 'warning'); return; }
    exportToCSV(orders, 'meltedcakes-orders.csv');
}

function exportMessagesCSV() {
    const msgs = JSON.parse(localStorage.getItem('meltedCakesMessages') || '[]');
    if (!msgs.length) { showNotification('No messages to export.', 'warning'); return; }
    exportToCSV(msgs, 'meltedcakes-messages.csv');
}

/* ===== Webhook / Notification stubs (requires backend) ===== */
async function sendWebhookNotification(payload, type){
    try{
        const cfg = JSON.parse(localStorage.getItem('meltedCakesAdminSettings') || '{}');
        if (!cfg || !cfg.webhook) return;
        await fetch(cfg.webhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type, payload })
        });
    }catch(e){
        console.warn('Webhook notify failed', e);
    }
}

/* ===== Admin Authentication (client-side only) ===== */
function isAdminAuthenticated(){
    return sessionStorage.getItem('meltedCakesAdminAuth') === 'true';
}

function showLoginModal(){
    if (document.getElementById('adminLogin')) return;
    const html = `
        <div id="adminLogin" class="admin-login-overlay">
            <div class="admin-login-box">
                <h3>Admin Login</h3>
                <input id="admin-pass" type="password" placeholder="Enter admin password">
                <div class="admin-login-actions">
                    <button onclick="authenticateAdmin()" class="admin-login-btn">Login</button>
                    <button onclick="closeLoginModal()" class="admin-login-btn alt">Cancel</button>
                </div>
                <p class="admin-hint">First-time default password: <strong>admin123</strong> (change in settings)</p>
            </div>
        </div>
    `;
    const div = document.createElement('div');
    div.innerHTML = html;
    document.body.appendChild(div.firstElementChild);
}

function closeLoginModal(){
    const el = document.getElementById('adminLogin');
    if (el) el.remove();
}

function authenticateAdmin(){
    const input = document.getElementById('admin-pass');
    const pass = input ? input.value : '';
    const settings = JSON.parse(localStorage.getItem('meltedCakesAdminSettings') || '{}');
    // If backend configured, attempt backend auth
    if (settings.backend) {
        fetch(settings.backend.replace(/\/$/, '') + '/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: pass })
        }).then(async res => {
            if (res.ok) {
                const data = await res.json();
                if (data && data.token) {
                    sessionStorage.setItem('meltedCakesAdminToken', data.token);
                    sessionStorage.setItem('meltedCakesAdminAuth', 'true');
                    closeLoginModal();
                    const modal = document.getElementById('adminModal');
                    if (modal) { modal.style.display = 'flex'; renderAdminTab('orders'); }
                    updateAdminNotifications();
                    showNotification('Logged in via backend', 'success');
                    return;
                }
            }
            // fallback to local check
            const correct = settings.adminPassword || 'admin123';
            if (pass === correct) {
                sessionStorage.setItem('meltedCakesAdminAuth', 'true');
                closeLoginModal();
                const modal = document.getElementById('adminModal');
                if (modal) { modal.style.display = 'flex'; renderAdminTab('orders'); }
                updateAdminNotifications();
            } else {
                showNotification('Incorrect password.', 'warning');
            }
        }).catch(err => {
            // network error, fallback to local
            const correct = settings.adminPassword || 'admin123';
            if (pass === correct) {
                sessionStorage.setItem('meltedCakesAdminAuth', 'true');
                closeLoginModal();
                const modal = document.getElementById('adminModal');
                if (modal) { modal.style.display = 'flex'; renderAdminTab('orders'); }
                updateAdminNotifications();
            } else {
                showNotification('Incorrect password or backend unreachable.', 'warning');
            }
        });
        return;
    }

    // No backend configured: local check
    const correct = settings.adminPassword || 'admin123';
    if (pass === correct) {
        sessionStorage.setItem('meltedCakesAdminAuth', 'true');
        closeLoginModal();
        // open modal now that we're authenticated
        const modal = document.getElementById('adminModal');
        if (modal) { modal.style.display = 'flex'; renderAdminTab('orders'); }
        updateAdminNotifications();
    } else {
        showNotification('Incorrect password.', 'warning');
    }
}

function renderAdminTab(tab) {
    const list = document.getElementById('admin-list');
    if (!list) return;
    list.innerHTML = '';
    if (tab === 'orders') {
        const orders = JSON.parse(localStorage.getItem('meltedCakesOrders') || '[]').slice().reverse();
        if (orders.length === 0) { list.innerHTML = '<p>No orders yet.</p>'; return; }
        orders.forEach(order => {
            const item = document.createElement('div');
            item.className = 'admin-item order';
            const statusLabel = order.read ? '<span class="status-pill" style="background:var(--card);color:var(--muted);border:1px solid rgba(107,62,38,0.08);">READ</span>' : '<span class="status-pill" style="background:var(--accent);color:var(--primary);border:1px solid rgba(107,62,38,0.08);">UNREAD</span>';
            item.innerHTML = `
                <div style="flex:1">
                    <div class="admin-item-row">
                        <strong>${order.customerName}</strong> — ${order.cakeType} (${order.cakeSize})
                    </div>
                    <div class="admin-item-details">${JSON.stringify(order, null, 2)}</div>
                </div>
                <div class="admin-item-meta">
                    <span>${order.orderDate} ${order.orderTime}</span>
                    ${statusLabel}
                    <button class="admin-mark-btn" onclick="markOrderRead('${order.id}')">${order.read ? 'Mark Unread' : 'Mark Read'}</button>
                </div>
            `;
            list.appendChild(item);
        });
    } else {
        const messages = JSON.parse(localStorage.getItem('meltedCakesMessages') || '[]').slice().reverse();
        if (messages.length === 0) { list.innerHTML = '<p>No messages yet.</p>'; return; }
        messages.forEach(msg => {
            const item = document.createElement('div');
            item.className = 'admin-item message';
            const statusLabel = msg.read ? '<span class="status-pill" style="background:#eef7ee;color:#2e7d32;border:1px solid rgba(46,125,50,0.08);">READ</span>' : '<span class="status-pill" style="background:#fff6f6;color:#c62828;border:1px solid rgba(198,40,40,0.08);">UNREAD</span>';
            item.innerHTML = `
                <div style="flex:1">
                    <div class="admin-item-row">
                        <strong>${msg.name}</strong> — ${msg.subject || ''}
                    </div>
                    <div class="admin-item-details">${msg.message}</div>
                </div>
                <div class="admin-item-meta">
                    <span>${msg.date}</span>
                    ${statusLabel}
                    <button class="admin-mark-btn" onclick="markMessageRead('${msg.id}')">${msg.read ? 'Mark Unread' : 'Mark Read'}</button>
                </div>
            `;
            list.appendChild(item);
        });
    }
}

function markOrderRead(id) {
    let orders = JSON.parse(localStorage.getItem('meltedCakesOrders') || '[]');
    orders = orders.map(o => { if (o.id === id) o.read = !o.read; return o; });
    localStorage.setItem('meltedCakesOrders', JSON.stringify(orders));
    updateAdminNotifications();
    renderAdminTab('orders');
}

function markMessageRead(id) {
    let msgs = JSON.parse(localStorage.getItem('meltedCakesMessages') || '[]');
    msgs = msgs.map(m => { if (m.id === id) m.read = !m.read; return m; });
    localStorage.setItem('meltedCakesMessages', JSON.stringify(msgs));
    updateAdminNotifications();
    renderAdminTab('messages');
}
