import { 
  initializeApp 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc 
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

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

let productName = document.getElementById("product-name");
let productdescription = document.getElementById("product-description");
let productPrice = document.getElementById("product-price");
let storeName = document.getElementById("store-name-input");
let productImage = document.getElementById("product-image");
let addProduct = document.getElementById("addProduct");
let loader = document.getElementById("loading-state");
let showProduct = document.getElementById("products-container");
let productMsg = document.getElementById("productMsg");
let loaderMsg = document.getElementById("loaderMsg");
let showAllProducts = document.getElementById("products-count");
let showStoreName = document.getElementById("store-name");

async function showSName(){
  const querySnapshot = await getDocs(collection(db, "admins"));
  querySnapshot.forEach((docSnap) => {
    showStoreName.innerHTML = `${docSnap.data().name}`;
  });
}
showSName();

showAllProducts.addEventListener("click", () => {
  loader.style.display = "block";
  loaderMsg.innerHTML = "Getting All Your Products! Please Wait...";
  productMsg.innerHTML = "All Your Store Products!";
  getProducts();
});

addProduct.addEventListener("click", async () => {
  loader.style.display = "block";
  loaderMsg.textContent = "Adding Your Product! Please Wait...";

  if (!productName.value.trim()) {
    return Swal.fire({ title: "Error!", text: "Enter Product Name!", icon: "error" });
  }
  if (!productdescription.value.trim()) {
    return Swal.fire({ title: "Error!", text: "Enter Product Description!", icon: "error" });
  }
  if (!productPrice.value || productPrice.value <= 0) {
    return Swal.fire({ title: "Error!", text: "Enter Valid Price!", icon: "error" });
  }
  if (!storeName.value.trim()) {
    return Swal.fire({ title: "Error!", text: "Enter Store Name!", icon: "error" });
  }
  if (!productImage.value.trim()) {
    return Swal.fire({ title: "Error!", text: "Enter Product Image URL!", icon: "error" });
  }

  try {
    const docRef = await addDoc(collection(db, "products"), {
      productName: productName.value.trim(),
      productDescription: productdescription.value.trim(),
      productPrice: parseFloat(productPrice.value),
      storeName: storeName.value.trim(),
      productImage: productImage.value.trim(),
      createdAt: new Date().toISOString(),
    });

    Swal.fire({ title: "Done!", text: "Product Added Successfully!", icon: "success" })
      .then(() => {
        loader.style.display = "none";
        productName.value = "";
        productdescription.value = "";
        productPrice.value = "";
        storeName.value = "";
        productImage.value = "";
        showProduct.innerHTML = "";
        getProducts();
      });

    console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    Swal.fire({ title: "Error!", text: "Failed to add product.", icon: "error" });
    console.error("Error adding document: ", e);
  }
});

async function getProducts() {
  loaderMsg.textContent = "Getting Your Products!";
  loader.style.display = "block"; 

  const querySnapshot = await getDocs(collection(db, "products"));

  loader.style.display = "none"; 
  productMsg.innerHTML = "Your Live Products!";
  showProduct.innerHTML = "";

  querySnapshot.forEach((docSnap) => {
    const data = docSnap.data();
    showProduct.innerHTML += `
      <div class="product-list">
        <div class="product-img">
          <img src="${data.productImage}" alt="No Product Img Found!" width="100px">
        </div>
        <div class="product-details">
          <h4 class="product-name"> Product Name: ${data.productName}</h4>
          <p class="product-description"> Product Description: ${data.productDescription}</p>
          <p class="product-price"> Product Price: ${data.productPrice}$</p>
          <button class="delete-btn" onclick="deleteProduct('${docSnap.id}')">Delete</button>
          <button class="edit-btn delete-btn">Edit</button>
        </div>
      </div>
      <div class="line"></div>
    `;
  });
}
window.deleteProduct = async function(productId) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",  
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await deleteDoc(doc(db, "products", productId));
        Swal.fire({
          title: "Deleted!",
          text: "Product has been deleted.",
          icon: "success"
        }).then(() => {
          getProducts(); 
        });
      } catch (error) {
        console.error("Error deleting product:", error);
        Swal.fire({
          title: "Error!",
          text: "Failed to delete product. Please try again.",
          icon: "error"
        });
      }
    }
  });
};

function Test(){
  Swal.fire({
    title: "Coming Soon!",
    text: "This feature is under development.",
    icon: "info",
  });
}