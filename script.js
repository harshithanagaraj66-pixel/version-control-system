let count = 0;

let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        count++;
        alert("Cart Items: " + count);
    });
});