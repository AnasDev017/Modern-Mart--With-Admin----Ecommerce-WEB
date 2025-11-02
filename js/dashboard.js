// Seller dashboard logic
let editingProductId = null;

document.addEventListener('DOMContentLoaded', function() {
    setupSellerDashboard();
});

function setupSellerDashboard() {
    // Check if user is authenticated and is a seller
    // if (!currentUser || currentUser.role !== 'seller') {
    //     showNotification('Access denied. Please login as a seller.', 'error');
    //     setTimeout(() => {
    //         window.location.href = 'seller-login.html';
    //     }, 2000);
    //     return;
    // }

    setupProductForm();
    loadSellerProducts();
    populateStoreInfo();
}

function populateStoreInfo() {
    const storeNameInput = document.getElementById('store-name-input');
    const sellerInfo = document.getElementById('seller-info');
    
    if (storeNameInput && currentUser.storeName) {
        storeNameInput.value = currentUser.storeName;
    }
}

function setupProductForm() {
    const productForm = document.getElementById('product-form');
    const cancelEditBtn = document.getElementById('cancel-edit');

    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleProductSubmit();
        });
    }

    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', function() {
            cancelEdit();
        });
    }
}

function handleProductSubmit() {
    const name = document.getElementById('product-name').value.trim();
    const description = document.getElementById('product-description').value.trim();
    const price = parseFloat(document.getElementById('product-price').value);
    const storeName = document.getElementById('store-name-input').value.trim();
    const imageUrl = document.getElementById('product-image').value.trim();
    const submitBtn = productForm.querySelector('button[type="submit"]');

    if (!name) {
        showFormError('Please enter product name');
        return;
    }

    if (!description) {
        showFormError('Please enter product description');
        return;
    }

    if (!price || price <= 0) {
        showFormError('Please enter a valid price');
        return;
    }

    if (!storeName) {
        showFormError('Please enter store name');
        return;
    }

    showLoading(submitBtn);

    // Simulate API call delay
    setTimeout(() => {
        const productData = {
            name,
            description,
            price,
            storeName,
            imageUrl: imageUrl || null,
            sellerId: currentUser.id
        };

        if (editingProductId) {
            // Update existing product
            const updatedProduct = updateProduct(editingProductId, productData);
            if (updatedProduct) {
                showNotification('Product updated successfully!');
                cancelEdit();
                loadSellerProducts();
            } else {
                showNotification('Failed to update product', 'error');
            }
        } else {
            // Add new product
            addProduct(productData);
            showNotification('Product added successfully!');
            clearForm();
            loadSellerProducts();
        }

        hideLoading(submitBtn);
    }, 1000);
}

function clearForm() {
    document.getElementById('product-name').value = '';
    document.getElementById('product-description').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('product-image').value = '';
    // Keep store name filled
}

function cancelEdit() {
    editingProductId = null;
    clearForm();
    
    // Update UI
    document.getElementById('form-title').innerHTML = '<i class="fas fa-plus-circle"></i> Add New Product';
    document.getElementById('submit-text').textContent = 'Add Product';
    document.getElementById('cancel-edit').style.display = 'none';
    
    // Update button icon
    const submitBtn = document.querySelector('#product-form button[type="submit"]');
    submitBtn.querySelector('i').className = 'fas fa-plus';
}

function loadSellerProducts() {
    const productsContainer = document.getElementById('products-container');
    const productsCount = document.getElementById('products-count');
    const loadingState = document.getElementById('loading-state');

    if (!productsContainer || !currentUser) return;

    // Show loading state
    if (loadingState) {
        loadingState.style.display = 'block';
    }

    // Simulate loading delay
    setTimeout(() => {
        const products = getProductsBySeller(currentUser.id);
        
        // Hide loading state
        if (loadingState) {
            loadingState.style.display = 'none';
        }

        // Update products count
        if (productsCount) {
            productsCount.textContent = `${products.length} Product${products.length !== 1 ? 's' : ''}`;
        }

        if (products.length > 0) {
            productsContainer.innerHTML = products.map(product => 
                createDashboardProductCard(product)
            ).join('');
        } else {
            productsContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <p>No products added yet</p>
                    <p>Start by adding your first product!</p>
                </div>
            `;
        }

        // Add animation
        addAnimationClass(productsContainer, 'fade-in');
    }, 500);
}

function editProduct(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId && p.sellerId === currentUser.id);
    
    if (!product) {
        showNotification('Product not found', 'error');
        return;
    }

    editingProductId = productId;
    
    // Populate form
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-description').value = product.description;
    document.getElementById('product-price').value = product.price;
    document.getElementById('store-name-input').value = product.storeName;
    document.getElementById('product-image').value = product.imageUrl || '';
    
    // Update UI
    document.getElementById('form-title').innerHTML = '<i class="fas fa-edit"></i> Edit Product';
    document.getElementById('submit-text').textContent = 'Update Product';
    document.getElementById('cancel-edit').style.display = 'block';
    
    // Update button icon
    const submitBtn = document.querySelector('#product-form button[type="submit"]');
    submitBtn.querySelector('i').className = 'fas fa-save';
    
    // Scroll to form
    document.querySelector('.dashboard-card').scrollIntoView({ behavior: 'smooth' });
}

function handleDeleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    const success = deleteProduct(productId, currentUser.id);
    if (success) {
        showNotification('Product deleted successfully!');
        loadSellerProducts();
        
        // If we were editing this product, cancel edit
        if (editingProductId === productId) {
            cancelEdit();
        }
    } else {
        showNotification('Failed to delete product', 'error');
    }
}