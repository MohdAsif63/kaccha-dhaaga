const quantity = document.getElementById("quantity");
const quantityInput = document.getElementById("quantityInput");

const increaseBtn = document.getElementById("increaseQty");
const decreaseBtn = document.getElementById("decreaseQty");

let count = 1;

increaseBtn.addEventListener("click", () => {
    count++;
    quantity.innerText = count;
    quantityInput.value = count;
});

decreaseBtn.addEventListener("click", () => {
    if (count > 1) {
        count--;
        quantity.innerText = count;
        quantityInput.value = count;
    }
});