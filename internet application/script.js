document.addEventListener('DOMContentLoaded', function () {
    const lipstickImage = document.getElementById('Lipstick');

    if (lipstickImage) {
        lipstickImage.addEventListener('mouseenter', function () {
            lipstickImage.src = 'lip1.jpeg';
        });

        lipstickImage.addEventListener('mouseleave', function () {
            lipstickImage.src = 'lip1.jpeg';
        });
    }

    const colorSelect = document.getElementById('colorSelect');
    const stockMessage = document.getElementById('stockMessage');

    if (colorSelect && stockMessage) {
        colorSelect.addEventListener('change', function () {
            const selectedColor = colorSelect.value;

            if (selectedColor === "") {
                stockMessage.textContent = "";
            } else if (selectedColor === "42" || selectedColor === "44") {
                stockMessage.textContent = "In Stock - Ready to ship!";
                stockMessage.style.color = "green";
            } else {
                stockMessage.textContent = "Low Stock - Only 2 left!";
                stockMessage.style.color = "orange";
            }
        });
    }

    const addToCartBtn = document.getElementById('addToCartBtn');

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function () {
            const selectedColor = colorSelect.value;

            if (selectedColor === "") {
                alert("Please select a color before adding to your cart.");
            } else {
                alert("Awesome! Color " + selectedColor + " has been added to your cart.");

                addToCartBtn.textContent = "Added!";
                addToCartBtn.style.backgroundColor = "green";

                setTimeout(function () {
                    addToCartBtn.textContent = "Add to Cart";
                    addToCartBtn.style.backgroundColor = "#ff1493";
                }, 2000);
            }
        });
    }
});
