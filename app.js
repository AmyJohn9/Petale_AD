if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js");
}

const products = [
  {id:1,name:"Rose Bouquet",price:500,image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946"},
  {id:2,name:"Tulip Basket",price:700,image:"https://images.unsplash.com/photo-1526045612212-70caf35c14df"},
  {id:3,name:"Orchid Vase",price:900,image:"https://images.unsplash.com/photo-1501004318641-b39e6451bec6"},
  {id:4,name:"Sunflower Combo",price:600,image:"https://images.unsplash.com/photo-1508747703725-719777637510"},
  {id:5,name:"Mixed Flower Box",price:1200,image:"https://images.unsplash.com/photo-1468327768560-75b778cbb551"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadProducts(){
  const container=document.getElementById("products");
  container.innerHTML="";
  products.forEach(p=>{
    container.innerHTML+=`
      <div class="card">
        <img src="${p.image}">
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

function addToCart(id){
  const product=products.find(p=>p.id===id);
  cart.push(product);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
}

function removeItem(index){
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  updateCart();
}

function updateCart(){
  const cartItems=document.getElementById("cartItems");
  const totalEl=document.getElementById("total");
  const cartCount=document.getElementById("cartCount");

  cartItems.innerHTML="";
  let total=0;

  cart.forEach((item,index)=>{
    total+=item.price;
    cartItems.innerHTML+=`
      <div class="cart-item">
        ${item.name} - ₹${item.price}
        <button onclick="removeItem(${index})">X</button>
      </div>
    `;
  });

  totalEl.innerText=total;
  cartCount.innerText=cart.length;
}

function toggleCart(){
  document.getElementById("cartDrawer").classList.toggle("active");
}

function openLogin(){
  document.getElementById("loginModal").style.display="flex";
}

function openSignup(){
  document.getElementById("signupModal").style.display="flex";
}

function login(){
  const u=loginUser.value;
  const p=loginPass.value;
  if(localStorage.getItem(u)===p){
    alert("Welcome back!");
    loginModal.style.display="none";
  }else{
    alert("Invalid credentials");
  }
}

function signup(){
  const u=signupUser.value;
  const p=signupPass.value;
  localStorage.setItem(u,p);
  alert("Account created!");
  signupModal.style.display="none";
}

loadProducts();
updateCart();