const products = [
  { 
    id: 1, 
    name: "T-Shirt", 
    price: 499, 
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
  },
  { 
    id: 2, 
    name: "Shoes", 
    price: 999, 
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
  },
  { 
    id: 3, 
    name: "Watch", 
    price: 1499, 
    image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400"
  },
  { 
    id: 4, 
    name: "Backpack", 
    price: 799, 
    image: "https://images.unsplash.com/photo-1509762774605-f07235a08f1f?w=400"
  }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

function displayProducts() {
  productList.innerHTML = "";
  products.forEach(product => {
    productList.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
  });

  totalPrice.textContent = total;
  cartCount.textContent = cart.length;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function clearCart() {
  cart = [];
  updateCart();
}

function generateBill() {
  if(cart.length === 0) {
    alert("Cart is empty!");
    return;
  }

  let billHTML = "";
  let total = 0;

  billHTML += `<p><strong>Date:</strong> ${new Date().toLocaleString()}</p>`;
  billHTML += "<hr>";

  cart.forEach(item => {
    total += item.price;
    billHTML += `<p>${item.name} - ₹${item.price}</p>`;
  });

  billHTML += "<hr>";
  billHTML += `<h3>Total Amount: ₹${total}</h3>`;

  document.getElementById("bill-content").innerHTML = billHTML;
  document.getElementById("bill-modal").style.display = "block";
}

function closeBill() {
  document.getElementById("bill-modal").style.display = "none";
}

function printBill() {
  let content = document.getElementById("bill-content").innerHTML;
  let win = window.open("", "", "width=600,height=600");
  win.document.write("<h2>🧾 Invoice</h2>");
  win.document.write(content);
  win.document.close();
  win.print();
}

displayProducts();
updateCart();