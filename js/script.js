// Global variables and utilities
let currentUser = null;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize application
function initializeApp() {
    loadCurrentUser();
    updateNavigation();
    setupDefaultProducts();
    setupMobileMenu();
}

// Load current user from localStorage
function loadCurrentUser() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        try {
            currentUser = JSON.parse(userData);
        } catch (error) {
            localStorage.removeItem('currentUser');
        }
    }
}

// Save current user to localStorage
function saveCurrentUser(user) {
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Logout user
function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    showNotification('Successfully logged out');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Update navigation based on user state
function updateNavigation() {
    const navAuth = document.getElementById('nav-auth');
    const welcomeText = document.getElementById('welcome-text');
    const sellerName = document.getElementById('seller-name');
    const storeName = document.getElementById('store-name');
    const logoutBtn = document.getElementById('logout-btn');

    if (currentUser && navAuth) {
        if (currentUser.role === 'seller') {
            navAuth.innerHTML = `
                <span class="welcome-text">Welcome, ${currentUser.name}</span>
                <button id="logout-btn" class="btn btn-destructive">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            `;
            // Re-attach event listener
            document.getElementById('logout-btn').addEventListener('click', logoutUser);
        } else {
            navAuth.innerHTML = `
                <span class="welcome-text">Welcome, ${currentUser.name}</span>
                <button id="logout-btn" class="btn btn-destructive">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            `;
            // Re-attach event listener
            document.getElementById('logout-btn').addEventListener('click', logoutUser);
        }
    }

    // Update seller info on dashboard
    if (welcomeText && currentUser) {
        welcomeText.textContent = `Welcome, ${currentUser.name}`;
    }
    if (sellerName && currentUser) {
        sellerName.textContent = currentUser.name;
    }
    if (storeName && currentUser && currentUser.storeName) {
        storeName.textContent = currentUser.storeName;
    }
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutUser);
    }
}

// Setup mobile menu
function setupMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
}

// Setup default products
function setupDefaultProducts() {
    const defaultProducts = [
        {
            id: 'default-1',
            name: 'Premium Wireless Headphones',
            description: 'High-quality wireless headphones with noise cancellation and superior sound quality.',
            price: 199.99,
            storeName: 'TechStore',
            imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-1',
            createdAt: new Date('2024-01-01').toISOString()
        },
        {
            id: 'default-2',
            name: 'Luxury Watch Collection',
            description: 'Elegant timepiece crafted with premium materials and Swiss movement.',
            price: 299.99,
            storeName: 'TimeZone',
            imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-2',
            createdAt: new Date('2024-01-02').toISOString()
        },
        {
            id: 'default-3',
            name: 'Athletic Running Shoes',
            description: 'High-performance running shoes designed for comfort and durability.',
            price: 129.99,
            storeName: 'SportZone',
            imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-3',
            createdAt: new Date('2024-01-03').toISOString()
        },
        {
            id: 'default-4',
            name: 'Smartphone Pro Max',
            description: 'Latest flagship smartphone with advanced camera system and powerful performance.',
            price: 899.99,
            storeName: 'TechHub',
            imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-4',
            createdAt: new Date('2024-01-04').toISOString()
        },
        {
            id: 'default-5',
            name: 'Vintage Leather Backpack',
            description: 'Handcrafted leather backpack perfect for travel and everyday use.',
            price: 89.99,
            storeName: 'LeatherCo',
            imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-5',
            createdAt: new Date('2024-01-05').toISOString()
        },
        {
            id: 'default-6',
            name: 'Premium Coffee Beans',
            description: 'Carefully selected arabica beans roasted to perfection for the ultimate coffee experience.',
            price: 24.99,
            storeName: 'BrewMaster',
            imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300',
            sellerId: 'default-seller-6',
            createdAt: new Date('2024-01-06').toISOString()
        }
    ];

    // Store default products if not already stored
    const existingProducts = getProducts();
    if (existingProducts.length === 0) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
}

// Get all products from localStorage
function getProducts() {
    const products = localStorage.getItem('products');
    return products ? JSON.parse(products) : [];
}

// Get products by seller
function getProductsBySeller(sellerId) {
    const products = getProducts();
    return products.filter(product => product.sellerId === sellerId);
}

// Add product
function addProduct(product) {
    const products = getProducts();
    const newProduct = {
        ...product,
        id: generateId(),
        createdAt: new Date().toISOString()
    };
    products.unshift(newProduct); // Add to beginning for "newly added"
    localStorage.setItem('products', JSON.stringify(products));
    return newProduct;
}

// Update product
function updateProduct(productId, updates) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
        products[index] = { ...products[index], ...updates };
        localStorage.setItem('products', JSON.stringify(products));
        return products[index];
    }
    return null;
}

// Delete product
function deleteProduct(productId, sellerId) {
    const products = getProducts();
    const productIndex = products.findIndex(p => p.id === productId && p.sellerId === sellerId);
    if (productIndex !== -1) {
        products.splice(productIndex, 1);
        localStorage.setItem('products', JSON.stringify(products));
        return true;
    }
    return false;
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get users from localStorage
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Add user
function addUser(user) {
    const users = getUsers();
    const newUser = {
        ...user,
        id: generateId(),
        createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
}

// Find user by email
function findUserByEmail(email) {
    const users = getUsers();
    return users.find(user => user.email === email);
}

// Show notification
function showNotification(message, type = 'success') {
    const container = document.getElementById('notification-container');
    if (!container) return;

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${type} fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    container.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);

    // Manual close
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    });
}

// Create product card HTML
function createProductCard(product, showActions = false) {
    const defaultImage = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300';
    
    return `
        <div class="product-card">
            <img src="${product.imageUrl || defaultImage}" alt="${product.name}" class="product-image" 
                 onerror="this.src='${defaultImage}'">
            <div class="product-content">
                <div class="product-header">
                    <span class="store-badge">${product.storeName}</span>
                    <span class="product-price">$${parseFloat(product.price).toFixed(2)}</span>
                </div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                ${showActions ? `
                    <div class="product-actions">
                        <button class="btn btn-secondary" onclick="editProduct('${product.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-destructive" onclick="handleDeleteProduct('${product.id}')">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                ` : `
                    <button class="btn btn-primary btn-full">
                        View Details
                    </button>
                `}
            </div>
        </div>
    `;
}

// Create dashboard product card HTML
function createDashboardProductCard(product) {
    const defaultImage = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300';
    
    return `
        <div class="dashboard-product-card">
            <img src="${product.imageUrl || defaultImage}" alt="${product.name}" class="dashboard-product-image"
                 onerror="this.src='${defaultImage}'">
            <div class="dashboard-product-content">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-header">
                    <span class="store-badge">${product.storeName}</span>
                    <span class="product-price">$${parseFloat(product.price).toFixed(2)}</span>
                </div>
            </div>
            <div class="dashboard-product-actions">
                <button class="btn btn-secondary" onclick="editProduct('${product.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-destructive" onclick="handleDeleteProduct('${product.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}

// Utility functions for form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

function showFormError(message) {
    showNotification(message, 'error');
}

// Add animation classes
function addAnimationClass(element, className) {
    if (element) {
        element.classList.add(className);
        setTimeout(() => element.classList.remove(className), 1000);
    }
}

// Simulate loading state
function showLoading(button) {
    if (button) {
        button.disabled = true;
        button.classList.add('btn-loading');
    }
}

function hideLoading(button) {
    if (button) {
        button.disabled = false;
        button.classList.remove('btn-loading');
    }
}