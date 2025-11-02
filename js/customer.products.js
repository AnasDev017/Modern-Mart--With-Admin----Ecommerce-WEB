import { 
    initializeApp 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { 
    getFirestore, 
    collection, 
    getDocs, 
    addDoc,
    getDoc,
    doc,
    updateDoc,
    arrayUnion
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

import { 
    getAuth,
    onAuthStateChanged,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// Firebase Initialization
const firebaseConfig = {
    apiKey: "AIzaSyD8dobbNPjjvqa3qCmG0zBEnuOdov8GZlk",
    authDomain: "e-commerce-store-1bb90.firebaseapp.com",
    projectId: "e-commerce-store-1bb90",
    storageBucket: "e-commerce-store-1bb90.firebasestorage.app",
    messagingSenderId: "715911110595",
    appId: "1:715911110595:web:48df4984272443b8606776",
    measurementId: "G-KW3DQMXBRE",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);


let userId = null;


onAuthStateChanged(auth, (user) => {
    if (user) {
        userId = user.uid;
        console.log("Logged in user:", userId);
    } else {
        userId = null;
        console.log("No user logged in");
    }
});

// Defaults
const defaultImage = "https://via.placeholder.com/400x300?text=No+Image";

// Element Selection
const showProduct = document.getElementById("products-grid");
const showProductDetails = document.getElementById("popup-cart-container");
let NewAddProducts = document.getElementById("newly-added-section");
let cartVal = document.getElementById("cartVal"); 
let showCartPro = document.getElementById("showCartPro"); 

// Product Card Creation
function createDashboardProductCard(product) {
    return `
        <div class="dashboard-product-card">
            <img src="${product.imageUrl || defaultImage}" 
                 alt="${product.name}" 
                 class="dashboard-product-image"
                 onerror="this.src='${defaultImage}'">
            <div class="dashboard-product-content">
                <h4 class="product-name">${product.name}</h4>
                <p class="product-description">${product.description}</p>
                <div class="product-header">
                    <span class="store-badge">${product.storeName || ''}</span>
                    <span class="product-price">Price: $${parseFloat(product.price).toFixed(2)}</span>
                    <span>
                        <i class="fa-solid fa-cart-plus" 
                           onclick="createProductDetailsCard('${product.id}')"></i>
                    </span>
                </div>
            </div>
        </div>
    `;
}

async function renderFirebaseProducts() {
    const querySnapshot = await getDocs(collection(db, "products"));
    if (querySnapshot.empty) {
        Swal.fire({
            icon: "info",
            title: "No Products",
            text: "No product available yet!",
            confirmButtonText: "OK"
        });
        return;
    }
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const fbProduct = {
            id: docSnap.id,
            name: data.productName,
            description: data.productDescription,
            price: data.productPrice,
            storeName: data.storeName || "Online Store",
            imageUrl: data.productImage
        };
        showProduct.innerHTML += createDashboardProductCard(fbProduct);
    });
}

async function createProductDetailsCard(productId) {
    async function autoLoader() {
        let timerInterval;
        await Swal.fire({
            title: "Please Wait!",
            html: "Loading! <b></b>.",
            timer: 2000,
            timerProgressBar: true,
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
                const timer = Swal.getPopup().querySelector("b");
                timerInterval = setInterval(() => {
                    timer.textContent = `${Swal.getTimerLeft()}`;
                }, 100);
            },
            willClose: () => {
                clearInterval(timerInterval);
            }
        });
    }

    const productRef = doc(db, "products", productId);
    const productSnap = await getDoc(productRef);
     
    let data;
    if (productSnap.exists()) {
        data = productSnap.data();
    } else {
        Swal.fire({
            icon: "error",
            title: "Error!",
            text: "Product not found!",
            confirmButtonText: "OK"
        });
        return;
    }

    await autoLoader();

    showProductDetails.style.display = "block";
    showProductDetails.innerHTML = `
        <div class="cart-item animate__animated animate__fadeIn">
            <button class="btn btn-close" id="closeCartBtn">
                <i class="fas fa-times"></i>
            </button>
            <img src="${data.productImage || data.imageUrl || defaultImage}" 
                 alt="${data.productName || data.name}" 
                 class="cart-item-image"
                 onerror="this.src='${defaultImage}'">
            <div class="cart-item-divider"></div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">Product Name: ${data.productName || data.name}</h4>
                <p class="cart-item-description">Product Description: ${data.productDescription || data.description}</p>
                <span class="cart-item-price">Product Price: $${parseFloat(data.productPrice || data.price).toFixed(2)}</span>
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="decreaseQuantity()">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">1</span>
                    <button class="quantity-btn" onclick="increaseQuantity()">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="btn btn-add-to-cart" onclick="addToCart('${productId}')">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
                <button class="btn btn-buy-now" onclick="placeOrderbtn()">
                    <i class="fas fa-shopping-bag" ></i> Place Order
                </button>
            </div>
        </div>
    `;

    document.getElementById("closeCartBtn").addEventListener("click", () => {
        showProductDetails.style.display = "none";
    });
}

window.createProductDetailsCard = createProductDetailsCard;

// Quantity Management
function increaseQuantity() {
    const quantityDisplay = document.querySelector(".quantity-display");
    let quantity = parseInt(quantityDisplay.textContent);
    quantity++;
    quantityDisplay.textContent = quantity;
}
window.increaseQuantity = increaseQuantity;

function decreaseQuantity() {
    const quantityDisplay = document.querySelector(".quantity-display");
    let quantity = parseInt(quantityDisplay.textContent);
    if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = quantity;
    }
}
window.decreaseQuantity = decreaseQuantity;

// Add to Cart
function addToCart(productId) {
    if (!userId) {
        Swal.fire({
            icon: "error",
            title: "Not Logged In",
            text: "Please login to add products to cart.",
            confirmButtonText: "OK"
        });
        return;
    }

    console.log("Adding to cart with product ID:", productId);
    Swal.fire({
        icon: "success",
        title: "Added to Cart!",
        text: "Product has been added to your cart.",
        confirmButtonText: "OK"
    }).then(() => {
        showProductDetails.style.display = "none";
        updateCartValue();
        showProductOncart(userId, productId);
    });
}
window.addToCart = addToCart;

// Initialization
(async function init() {
    await Swal.fire({
        title: "Loading Products...",
        timer: 3000,
        timerProgressBar: true,
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    showProduct.innerHTML = "";
    await renderFirebaseProducts();
})();

// Cart Display
let totalCart = document.getElementById("totalcart");
let showTotalcart = document.getElementById("chaeckCartBox");

totalCart.addEventListener("click", () => {
    showTotalcart.style.display = "block";
});

// Update Cart Value
function updateCartValue() {
    let currentVal = parseInt(cartVal.innerHTML) || 0;
    currentVal++;
    cartVal.innerHTML = currentVal;
}
window.updateCartValue = updateCartValue;

async function showProductOncart(userId, productId) {
    if (!userId) {
        console.log("No user logged in, cannot update cart.");
        return;
    }

    const productRef = doc(db, "products", productId);
    const productSnap = await getDoc(productRef);

    if (productSnap.exists()) {
        const productData = productSnap.data();

        // Show in UI
        showCartPro.innerHTML += `<div class="checkout-item-info animate__animated animate__fadeInUpBig">
            <img src="${productData.productImage || defaultImage}" alt="Product Img" class="item-image">
            <div class="item-details">
                <h3 class="item-name">Product Name: ${productData.productName}</h3>
                <p class="item-description-info">Description: ${productData.productDescription}</p>
                <p class="item-price-info">$${parseFloat(productData.productPrice).toFixed(2)}</p>
                <div class="item-quantity-control">
                    <button class="quantity-decrement" onclick="decreaseQuantity()">-</button>
                    <span class="quantity-value-info">1</span>
                    <button class="quantity-increment" onclick="decreaseQuantity()">+</button>
                </div>
            </div>
        </div>`;
    }
}
window.showProductOncart = showProductOncart;

function closeTotalcart() {
    showTotalcart.style.display = "none";
}
window.closeTotalcart = closeTotalcart;
let placeOrder = document.getElementById("placeOrder")
 placeOrder.addEventListener("click",()=>{
     Swal.fire({
         icon: "success",
         title: "Order Placed!",
         text: "Your order has been placed successfully.",
         confirmButtonText: "OK"
     })
 })

 function placeOrderbtn(){
        Swal.fire({
            icon: "success",
            title: "Order Placed!",
            text: "Your order has been placed successfully.",
            confirmButtonText: "OK"
        });
    
 }
 window.placeOrderbtn = placeOrderbtn