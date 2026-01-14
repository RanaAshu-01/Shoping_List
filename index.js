let searchBox = document.querySelector("#searchBox");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// SHOW PRODUCTS
products.forEach((obj) => {
  let id = obj.productid;
  let productName = obj.name;
  let productImg = obj.img;
  let priceList = obj.price;
  let add = obj.btn;

  let div = document.createElement("div");
  div.className = "allboxes";
  div.dataset.id = id;

  let img = document.createElement("img");
  img.src = productImg;
  img.alt = productName;

  let h2 = document.createElement("h2");
  h2.innerHTML = productName;

  let h3 = document.createElement("h3");
  h3.innerHTML = priceList;

  let btn = document.createElement("button");
  btn.innerHTML = add;
  btn.dataset.id = id;

  // ADD TO CART
  btn.addEventListener("click", function () {
    let found = cart.find(item => item.id === id);

    if (found) {
      found.quantity++;
    } else {
      cart.push({
        id,
        productName,
        productImg,
        priceList: cleanPrice(priceList),
        quantity: 1
      });
    }

    saveCart();
    showCart();
  });

  div.appendChild(img);
  div.appendChild(h2);
  div.appendChild(h3);
  div.appendChild(btn);

  document.querySelector("#items").appendChild(div);
});


// SEARCH FILTER
searchBox.addEventListener("input", () => {
  let value = searchBox.value.toLowerCase();
  let items = document.querySelectorAll("#items .allboxes");

  items.forEach(item => {
    let name = item.querySelector("h2").innerHTML.toLowerCase();

    if (name.includes(value)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});


// OPEN CART
document.querySelector(".cart").addEventListener("click", () => {
  document.querySelector("#cartPage").style.display = "block";
  showCart();
});


// SHOW CART
function showCart() {
  let cartItems = document.querySelector("#cartItems");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    let div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <img src="${item.productImg}">
      <h3>${item.productName}</h3>
      <p>₹ ${item.priceList.toLocaleString()}</p>

      <div class="qtyBox">
        <button class="minus" data-id="${item.id}">-</button>
        <span class="qty" data-id="${item.id}">${item.quantity}</span>
        <button class="plus" data-id="${item.id}">+</button>
      </div>

      <button class="removeBtn" data-id="${item.id}">Remove</button>
    `;

    cartItems.appendChild(div);
  });

  // REMOVE
  document.querySelectorAll(".removeBtn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      let id = e.target.dataset.id;
      cart = cart.filter(item => item.id != id);
      saveCart();
      showCart();
    });
  });

  // PLUS
  document.querySelectorAll(".plus").forEach(btn => {
    btn.addEventListener("click", (e) => {
      let id = e.target.dataset.id;
      let p = cart.find(i => i.id == id);
      p.quantity++;
      saveCart();
      showCart();
    });
  });

  // MINUS
  document.querySelectorAll(".minus").forEach(btn => {
    btn.addEventListener("click", (e) => {
      let id = e.target.dataset.id;
      let p = cart.find(i => i.id == id);

      if (p.quantity > 1) {
        p.quantity--;
      } else {
        cart = cart.filter(i => i.id != id);
      }

      saveCart();
      showCart();
    });
  });

  // TOTAL PRICE
  let total = cart.reduce((acc, item) => acc + (item.priceList * item.quantity), 0);

  document.querySelector("#totalprice").innerHTML = "₹ " + total.toLocaleString();


  document.querySelector("#closeCart").addEventListener("click", () => {
  document.querySelector("#cartPage").style.display = "none";
});

};


// CLEAN PRICE STRING → NUMBER
function cleanPrice(price) {
  return Number(price.replace(/[^0-9]/g, ""));
};


// SAVE CART TO LOCAL STORAGE
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
};
