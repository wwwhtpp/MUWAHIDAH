// ===============================
// WHATSAPP ORDER
// ===============================

function orderProduct(productName, price) {

    const phone = "212650527938";

    const message =
        `Hello, I would like to order:\n\n` +
        `Product: ${productName}\n` +
        `Price: ${price}\n\n` +
        `Please send me more information about sizes and availability.`;

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", function () {

    mobileMenu.classList.add("active");

});

closeMenu.addEventListener("click", function () {

    mobileMenu.classList.remove("active");

});


// Close menu when clicking a link

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        mobileMenu.classList.remove("active");

    });

});


// ===============================
// HEADER EFFECT
// ===============================

window.addEventListener("scroll", function() {

    const header =
        document.querySelector(".header");

    if (window.scrollY > 50) {

        header.style.background = "#000";

    } else {

        header.style.background = "#050505";

    }

});


// ===============================
// SIMPLE REVEAL ANIMATION
// ===============================

const elements =
    document.querySelectorAll(
        ".product, .intro, .brand-text, .contact"
    );

const observer =
    new IntersectionObserver(

        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                }

            });

        },

        {
            threshold: 0.12
        }

    );


elements.forEach(function(element) {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(element);

});
let cart = [];

// Paste the Apps Script Web App URL here after deploying it from your order sheet.
const ORDER_ENDPOINT = "https://script.google.com/macros/s/AKfycbxJayrnzQAfYYmZJk5qd5QkVU5v2q9EQYgFZACp_fxYiQ9AmFsuqGIUOrC9VdUGewTI/exec";

function addToCart(name, price = null) {

    const existingProduct =
        cart.find(item => item.name === name);

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    document
        .getElementById("cartOverlay")
        .classList.add("active");
}


function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let count = 0;
    let hasUnpricedItems = false;

    cart.forEach((item, index) => {

        count += item.quantity;
        if (item.price === null) hasUnpricedItems = true;

        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>${item.price === null ? "Price to confirm" : `${item.price} DH`} · Qty ${item.quantity}</p>

                </div>

                <button
                    class="remove-item"
                    onclick="removeFromCart(${index})">

                    REMOVE

                </button>

            </div>

        `;

    });

    cartCount.textContent = count;

    cartTotal.textContent = hasUnpricedItems ? "To confirm" : "0 DH";
}


function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}


function startCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    document.getElementById("orderForm").hidden = false;
    document.getElementById("checkoutBtn").hidden = true;
    document.getElementById("customerName").focus();
}


function checkoutWhatsApp(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;
    }

    const form = document.getElementById("orderForm");

    if (!form.checkValidity()) {

        form.reportValidity();

        return;
    }

    const customer = new FormData(form);

    const order = {
        name: customer.get("name"),
        phone: customer.get("phone"),
        city: customer.get("city"),
        address: customer.get("address"),
        items: cart.map(item => ({ name: item.name, quantity: item.quantity })),
        submittedAt: new Date().toISOString()
    };

    const submitButton = form.querySelector("[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "SENDING...";

    fetch(ORDER_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(order)
    })
        .then(() => {
            alert("Thank you! Your request was sent. We will contact you to confirm availability and prices.");
            cart = [];
            updateCart();
            form.reset();
            form.hidden = true;
            document.getElementById("checkoutBtn").hidden = false;
            document.getElementById("cartOverlay").classList.remove("active");
        })
        .catch(() => {
            alert("We couldn't send your request. Please try again or contact us on WhatsApp.");
        })
        .finally(() => {
            submitButton.disabled = false;
            submitButton.textContent = "SEND ORDER REQUEST";
        });
}


document
    .getElementById("cartBtn")
    .addEventListener("click", function() {

        document
            .getElementById("cartOverlay")
            .classList.add("active");

    });


document
    .getElementById("checkoutBtn")
    .addEventListener("click", startCheckout);


document
    .getElementById("orderForm")
    .addEventListener("submit", checkoutWhatsApp);


document
    .getElementById("cartClose")
    .addEventListener("click", function() {

        document
            .getElementById("cartOverlay")
            .classList.remove("active");

    });
