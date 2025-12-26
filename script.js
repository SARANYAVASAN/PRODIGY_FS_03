function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({ name: name, price: price });

  localStorage.setItem("cart", JSON.stringify(cart));

  alert(name + " added to cart");
}
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let table = document.getElementById("cartItems");
  let total = 0;

  table.innerHTML = "";

  cart.forEach((item, index) => {
    let row = table.insertRow();
    row.insertCell(0).innerText = item.name;
    row.insertCell(1).innerText = "₹" + item.price;

    let btn = document.createElement("button");
    btn.innerText = "Remove";
    btn.onclick = () => removeFromCart(index);

    row.insertCell(2).appendChild(btn);
    total += item.price;
  });

  document.getElementById("total").innerText =
    "Total Amount: ₹" + total;
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// auto load when cart page opens
if (document.getElementById("cartItems")) {
  loadCart();
}