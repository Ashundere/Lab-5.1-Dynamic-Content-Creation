const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");
let buttonPressed = 0;

let totalPrice = 0;

// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

// Function to remove an item
function removeItem(event) {
  const item = event.target.closest("li");
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

addProductButton.addEventListener("click", function () {
  item = productNameInput.value;
  price = productPriceInput.value;
  if (item == '') {
    alert("Please input an item");
  } else if (price == '') {
    alert("Please input a price");
  }else {
    let listItem = document.createElement("li");
    listItem.setAttribute("id", `${buttonPressed}`);
    listItem.setAttribute("class", `${price}`)
    listItem.innerHTML = `${item} --$${price} <button class="remove-from-cart">Delete</button>`;
    cart.appendChild(listItem);
    updateTotalPrice(Number(price))
    buttonPressed++;
    productNameInput.value = "";
    productPriceInput.value = "";
  }
});

cart.addEventListener('click', (event) => {
const productId = event.target.closest('li').id;
const itemId = document.getElementById(`${productId}`)

if (event.target.classList.contains('remove-from-cart')) {
    itemId.remove();
    updateTotalPrice(Number(-(itemId.className)))
}
});
