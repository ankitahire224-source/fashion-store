// ===================== script.js =====================
    {id:1, name:"Casual Shirt", price:799},
    {id:2, name:"Stylish T-Shirt", price:499},
    {id:3, name:"Denim Jeans", price:1299},
    {id:4, name:"Cotton Pants", price:999}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(){
    const list = document.getElementById("product-list");
    if(!list) return;

    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        `;
        list.appendChild(div);
    });
}

function addToCart(id){
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount(){
    const count = document.getElementById("cart-count");
    if(count) count.innerText = cart.length;
}

function goToCart(){
    window.location.href = "cart.html";
}

function loadCart(){
    const itemsDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("total");
    if(!itemsDiv) return;

    let total = 0;
    cart.forEach(id => {
        const p = products.find(x => x.id === id);
        total += p.price;
        const ptag = document.createElement("p");
        ptag.innerText = `${p.name} - ₹${p.price}`;
        itemsDiv.appendChild(ptag);
    });

    totalDiv.innerText = "Total: ₹" + total;
}

function checkout(){
    window.location.href = "checkout.html";
}

// Run functions
displayProducts();
updateCartCount();
loadCart();

