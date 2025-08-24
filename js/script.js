const totalPrice = document.getElementsByClassName("total");
const cards = document.querySelectorAll(".card");
let cart = [];

cards.forEach((card) => {
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const cardTitle = card.querySelector(".card-title").textContent;
  const price = parseFloat(card.querySelector(".unit-price").textContent);
  const quantityEl = card.querySelector(".quantity");
  const heartEl = card.querySelector(".fa-heart");
  const deleteBtn = card.querySelector(".fa-trash-alt");

  let quantity = 0;

  function updateCart() {
    const item = cart.find((c) => c.title === cardTitle);
    if (item) {
      item.quantity = quantity;
    } else if (quantity > 0) {
      cart.push({ title: cardTitle, price, quantity });
    }

    if (item && quantity === 0) {
      cart = cart.filter((c) => c.title !== cardTitle);
    }

    const total = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
    totalPrice[0].textContent = total + " $";
  }

  plusBtn.addEventListener("click", () => {
    quantity++;
    quantityEl.textContent = quantity;
    updateCart();
  });

  minusBtn.addEventListener("click", () => {
    if (quantity === 0) return;
    quantity--;
    quantityEl.textContent = quantity;
    updateCart();
  });

  heartEl.addEventListener("click", () => {
    heartEl.classList.toggle("liked");
  });

  deleteBtn.addEventListener("click", () => {
    quantity = 0;
    card.remove();
    updateCart();
  });
});
