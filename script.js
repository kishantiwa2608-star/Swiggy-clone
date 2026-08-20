document.addEventListener("DOMContentLoaded",function(){
let cart=[];
const $=id=>document.getElementById(id);
const cartBtn=$("cartBtn"),cartCount=$("cartCount"),sidebar=$("cartSidebar"),overlay=$("cartOverlay"),close=$("closeCart"),itemsBox=$("cartItems"),subtotalBox=$("cartTotal"),feeBox=$("deliveryFee"),finalBox=$("finalTotal");

function openCart(){sidebar.classList.add("active");overlay.classList.add("active")}
function closeCart(){sidebar.classList.remove("active");overlay.classList.remove("active")}
cartBtn.addEventListener("click",openCart);close.addEventListener("click",closeCart);overlay.addEventListener("click",closeCart);

function renderCart(){
itemsBox.innerHTML="";
if(!cart.length){
itemsBox.innerHTML='<div class="empty-cart"><div>🛒</div><h3>Your cart is empty</h3><p>Add delicious food to your cart.</p></div>';
cartCount.textContent="0";subtotalBox.textContent="₹0";feeBox.textContent="₹0";finalBox.textContent="₹0";return;
}
let subtotal=0,count=0;
cart.forEach((item,index)=>{
let line=item.price*item.qty;subtotal+=line;count+=item.qty;
let div=document.createElement("div");div.className="cart-item";
div.innerHTML=`<div class="cart-item-info"><h4>${item.name}</h4><p>₹${item.price} each</p></div><div class="cart-item-right"><strong>₹${line}</strong><div class="quantity"><button class="quantity-btn decrease" data-i="${index}">−</button><span>${item.qty}</span><button class="quantity-btn increase" data-i="${index}">+</button></div><button class="remove-item" data-i="${index}">Remove</button></div>`;
itemsBox.appendChild(div);
});
cartCount.textContent=count;subtotalBox.textContent="₹"+subtotal;
let fee=subtotal>=499?0:40;feeBox.textContent=fee===0?"FREE":"₹"+fee;finalBox.textContent="₹"+(subtotal+fee);
document.querySelectorAll(".increase").forEach(b=>b.onclick=()=>{cart[+b.dataset.i].qty++;renderCart()});
document.querySelectorAll(".decrease").forEach(b=>b.onclick=()=>{let i=+b.dataset.i;if(cart[i].qty>1)cart[i].qty--;else cart.splice(i,1);renderCart()});
document.querySelectorAll(".remove-item").forEach(b=>b.onclick=()=>{cart.splice(+b.dataset.i,1);renderCart()});
}
document.querySelectorAll(".add-btn").forEach(btn=>btn.addEventListener("click",()=>{
let name=btn.dataset.food,price=Number(btn.dataset.price),found=cart.find(x=>x.name===name);
if(found)found.qty++;else cart.push({name,price,qty:1});
renderCart();openCart();btn.textContent="✓ Added";btn.classList.add("added");
setTimeout(()=>{btn.textContent="+ Add";btn.classList.remove("added")},900);
}));

$("checkoutBtn").addEventListener("click",()=>{
if(!cart.length){alert("Your cart is empty!");return}
let total=cart.reduce((s,x)=>s+x.price*x.qty,0);let fee=total>=499?0:40;
alert("🎉 Order placed successfully!\n\nTotal: ₹"+(total+fee)+"\n\nThank you for using Swiggy!");
cart=[];renderCart();closeCart();
});

document.querySelectorAll(".favorite").forEach(b=>b.addEventListener("click",()=>{b.classList.toggle("active");b.textContent=b.classList.contains("active")?"♥":"♡"}));

function searchFood(value){
value=value.trim().toLowerCase();let cards=document.querySelectorAll(".restaurant-card"),found=0;
if(!value){cards.forEach(c=>c.style.display="block");$("searchMessage").textContent="";return}
cards.forEach(c=>{let hay=(c.textContent+" "+c.dataset.name+" "+c.dataset.category).toLowerCase();let yes=hay.includes(value);c.style.display=yes?"block":"none";if(yes)found++});
$("searchMessage").textContent=found?`✓ ${found} restaurant(s) found for "${value}"`:`❌ No restaurants found for "${value}"`;
$("restaurants").scrollIntoView({behavior:"smooth"});
}
$("searchBtn").addEventListener("click",()=>searchFood($("searchInput").value));
$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")searchFood(e.target.value)});

document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{$("searchInput").value=b.dataset.category;searchFood(b.dataset.category)}));
document.querySelectorAll(".offer-btn").forEach(b=>b.addEventListener("click",()=>document.getElementById("restaurants").scrollIntoView({behavior:"smooth"})));

$("locationBtn").addEventListener("click",()=>{
let v=prompt("Enter your delivery location:");
if(v&&v.trim())$("locationText").textContent=v.trim()+" ▾";
});
$("loginBtn").addEventListener("click",()=>{
let name=prompt("Enter your name:");
if(name&&name.trim()){$("loginBtn").textContent="Hi, "+name.trim();alert("Welcome, "+name.trim()+"! 🎉")}
});
renderCart();
});
