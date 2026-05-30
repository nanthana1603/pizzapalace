const cartItems = document.getElementById("cart-items");

function addToCart(product){

  const li = document.createElement("li");

  li.innerText = product + " Added To Cart 🍕";

  cartItems.appendChild(li);

}

function sendOTP(){

  alert("OTP Sent Successfully");

}

function verifyOTP(){

  alert("OTP Verified Successfully");

}