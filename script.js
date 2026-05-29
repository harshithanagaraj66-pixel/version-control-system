let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Product Added to Cart");
    });
});

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    let filter = searchInput.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        let product = card.querySelector("h2").innerText.toLowerCase();

        if (product.includes(filter)) {
            card.style.display = "block";
        }
        else {
            card.style.display = "none";
        }

    });

});