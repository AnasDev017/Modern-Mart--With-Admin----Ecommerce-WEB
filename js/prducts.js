// Products page logic
document.addEventListener('DOMContentLoaded', function() {
    setupProductsPage();
});

function setupProductsPage() {
    loadProducts();
}

function loadProducts() {
    const productsGrid = document.getElementById('products-grid');
    const newlyAddedGrid = document.getElementById('newly-added-grid');
    const newlyAddedSection = document.getElementById('newly-added-section');
    const loadingState = document.getElementById('loading-state');

    if (!productsGrid) return;

    // Show loading state
    if (loadingState) {
        loadingState.style.display = 'block';
    }

    // Simulate loading delay
    setTimeout(() => {
        const allProducts = getProducts();
        const userProducts = allProducts.filter(product => !product.id.startsWith('default-'));
        const defaultProducts = allProducts.filter(product => product.id.startsWith('default-'));
        
        // Hide loading state
        if (loadingState) {
            loadingState.style.display = 'none';
        }

        // Show newly added section if there are user products
        if (userProducts.length > 0 && newlyAddedSection && newlyAddedGrid) {
            newlyAddedSection.style.display = 'block';
            const newlyAdded = userProducts.slice(0, 4); // Show first 4 newest
            newlyAddedGrid.innerHTML = newlyAdded.map(product => createProductCard(product)).join('');
        }

        // Show all products
        const combinedProducts = [...userProducts, ...defaultProducts];
        if (combinedProducts.length > 0) {
            productsGrid.innerHTML = combinedProducts.map(product => createProductCard(product)).join('');
        } else {
            productsGrid.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-shopping-bag"></i>
                    <p>No products available</p>
                    <p>Check back soon for amazing deals!</p>
                </div>
            `;
        }

        // Add fade-in animation
        addAnimationClass(productsGrid, 'fade-in');
        if (newlyAddedGrid) {
            addAnimationClass(newlyAddedGrid, 'fade-in');
        }
    }, 500);
}