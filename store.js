
function addToCart(name,price){
let cart = JSON.parse(localStorage.getItem('cart')) || [];
cart.push({name:name,price:price});
localStorage.setItem('cart',JSON.stringify(cart));
alert('Added to cart');
}

function loadCart(){
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let container = document.getElementById('cartItems');
let total = 0;

cart.forEach(item=>{
let div=document.createElement('div');
div.innerHTML=item.name + " - AED " + item.price;
container.appendChild(div);
total += item.price;
});

document.getElementById('total').innerHTML="Total: AED "+total;
}
