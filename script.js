// CAMPUS CANTEEN ORDERING SYSTEM
// WT LAB TASK 03 - EXTENSION
// Libraries: Typewriter.js, Particles.js, Vanilla Tilt.js


// MODULE 1: VARIABLES AND SCOPE

const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cart = [];

function exploreScope() {
    var oldStyleVariable = "var can be reassigned and redeclared";
    let foodItem = "Veg Fried Rice";
    const foodPrice = 80;

    function showLocalValues() {
        let bill = foodPrice * 2;
        return "Function scope: bill for 2 " + foodItem + " = ₹" + bill;
    }

    if (true) {
        let discount = 10;
        const message = "Block scope: discount = " + discount + "%";
        console.log(message);
    }

    function outerCart() {
        let cartTotal = 160;

        function innerCart() {
            return "Lexical scope: inner function can access cartTotal = ₹" + cartTotal;
        }

        return innerCart();
    }

    document.getElementById("scopeOutput").textContent =
        canteenName + " | " + oldStyleVariable + " | " +
        showLocalValues() + " | " + outerCart() +
        " | GST = " + (gstRate * 100) + "%";

    console.log("Variables and scope demonstrated.");
}

document.getElementById("scopeBtn").addEventListener("click", exploreScope);


// MODULE 2: FUNCTIONS

function calculateTotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function(amount) {
    return amount * gstRate;
};

const calculateDiscount = amount => amount * 0.10;

function welcomeMessage() {
    return "Welcome to " + canteenName;
}

(function initializeCanteen() {
    console.log("Canteen Application Initialized");
})();

document.getElementById("declarationBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Function Declaration: ₹100 × 2 = ₹" + calculateTotal(100, 2);
});

document.getElementById("expressionBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Function Expression: 5% GST on ₹500 = ₹" + calculateGST(500).toFixed(2);
});

document.getElementById("arrowBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Arrow Function: 10% discount on ₹500 = ₹" + calculateDiscount(500).toFixed(2);
});

document.getElementById("anonymousBtn").addEventListener("click", function() {
    document.getElementById("functionOutput").textContent =
        "Anonymous function executed when this button was clicked.";
});

document.getElementById("iifeBtn").addEventListener("click", function() {
    (function() {
        document.getElementById("functionOutput").textContent =
            welcomeMessage() + " (IIFE demonstration)";
    })();
});


// MODULE 3: EVENTS

const mouseBox = document.getElementById("mouseBox");
const eventOutput = document.getElementById("eventOutput");

mouseBox.addEventListener("click", function() {
    eventOutput.textContent = "Mouse click event occurred.";
});

mouseBox.addEventListener("dblclick", function() {
    eventOutput.textContent = "Mouse double-click event occurred.";
});

mouseBox.addEventListener("mouseover", function() {
    mouseBox.classList.add("active");
    eventOutput.textContent = "Mouseover event: pointer entered the box.";
});

mouseBox.addEventListener("mouseout", function() {
    mouseBox.classList.remove("active");
    eventOutput.textContent = "Mouseout event: pointer left the box.";
});

document.addEventListener("keydown", function(event) {
    if (document.activeElement.id === "searchFood") {
        eventOutput.textContent = "Keydown event: you pressed " + event.key;
    }
});

document.getElementById("searchFood").addEventListener("input", function() {
    const typed = this.value.toLowerCase();

    const matches = foodItems.filter(item =>
        item.name.toLowerCase().includes(typed)
    );

    eventOutput.textContent = typed
        ? "Input event: matching foods: " +
          (matches.map(item => item.name).join(", ") || "No match")
        : "Enter a food name to search.";
});

const studentNameInput = document.getElementById("studentName");

studentNameInput.addEventListener("focus", function() {
    eventOutput.textContent = "Focus event: name field selected.";
});

studentNameInput.addEventListener("blur", function() {
    eventOutput.textContent = "Blur event: name field left.";
});

document.getElementById("demoForm").addEventListener("submit", function(event) {
    event.preventDefault();

    eventOutput.textContent =
        "Form submit event: Hello, " + studentNameInput.value + "!";
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML document is ready.");
});


// MODULE 4: EVENT HANDLING AND EVENT TRIGGERS

function inlineMessage() {
    document.getElementById("triggerOutput").textContent =
        "Inline event handler executed.";
}

document.getElementById("domBtn").onclick = function() {
    document.getElementById("triggerOutput").textContent =
        "DOM event property (onclick) executed.";
};

function listenerMessage() {
    document.getElementById("triggerOutput").textContent =
        "addEventListener handler executed.";
}

const listenerButton = document.getElementById("listenerBtn");

listenerButton.addEventListener("click", listenerMessage);

document.getElementById("removeListenerBtn").addEventListener("click", function() {
    listenerButton.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").textContent =
        "Listener removed. The addEventListener button will no longer run its handler.";
});

document.getElementById("autoAddBtn").addEventListener("click", function() {
    const firstAddButton = document.querySelector(".add-to-cart");

    if (firstAddButton) {
        firstAddButton.click();

        document.getElementById("triggerOutput").textContent =
            "click() triggered the first Add to Cart button.";
    }
});

document.getElementById("customEventBtn").addEventListener("click", function() {
    const cartElement = document.getElementById("cartItems");

    const cartEvent = new CustomEvent("cartUpdated", {
        detail: {
            itemCount: cart.reduce((sum, item) => sum + item.quantity, 0)
        }
    });

    cartElement.dispatchEvent(cartEvent);
});

document.getElementById("cartItems").addEventListener("cartUpdated", function(event) {
    document.getElementById("triggerOutput").textContent =
        "CustomEvent received: cart contains " + event.detail.itemCount + " item(s).";
});


// MODULE 5: POPUP BOXES

document.getElementById("alertBtn").addEventListener("click", function() {
    alert("Welcome to Campus Canteen!");
});

document.getElementById("confirmBtn").addEventListener("click", function() {
    const answer = confirm("Do you want to place your order?");

    document.getElementById("popupOutput").textContent =
        answer
            ? "You selected OK: order confirmation received."
            : "You selected Cancel: order not confirmed.";
});

document.getElementById("promptBtn").addEventListener("click", function() {
    const name = prompt("Please enter your name:");

    document.getElementById("popupOutput").textContent =
        name === null
            ? "Name entry cancelled."
            : "Welcome, " + (name.trim() || "Customer") + "!";
});


// MODULE 6: FOOD MENU

const foodItems = [
    { id: 1, name: "Veg Fried Rice", price: 80, emoji: "🍚" },
    { id: 2, name: "Chicken Biryani", price: 150, emoji: "🍛" },
    { id: 3, name: "Masala Dosa", price: 60, emoji: "🥞" },
    { id: 4, name: "Sandwich", price: 50, emoji: "🥪" },
    { id: 5, name: "Fresh Juice", price: 40, emoji: "🧃" }
];

function displayFoodMenu() {
    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    foodItems.forEach(function(food) {
        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-emoji">${food.emoji}</div>
            <h3>${food.name}</h3>
            <p class="price">₹${food.price}</p>
            <button class="add-to-cart" data-id="${food.id}">
                Add to Cart
            </button>
        `;

        foodGrid.appendChild(card);
    });

    // VANILLA TILT.JS

    if (window.VanillaTilt) {
        VanillaTilt.init(
            document.querySelectorAll(".food-card"),
            {
                max: 15,
                speed: 400,
                glare: true,
                "max-glare": 0.3
            }
        );
    }

    document.querySelectorAll(".add-to-cart").forEach(function(button) {
        button.addEventListener("click", function() {
            addToCart(Number(this.dataset.id));
        });
    });
}


// ADD TO CART

function addToCart(foodId) {
    const food = foodItems.find(item => item.id === foodId);
    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();

    document.getElementById("orderOutput").textContent =
        food.name + " added to cart.";
}


// CHANGE QUANTITY

function changeQuantity(foodId, amount) {
    const item = cart.find(food => food.id === foodId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== foodId);
    }

    displayCart();
}


// REMOVE ITEM

function removeItem(foodId) {
    cart = cart.filter(food => food.id !== foodId);
    displayCart();
}


// DISPLAY CART

function displayCart() {
    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        cartItems.innerHTML = "";

        cart.forEach(function(item) {
            const row = document.createElement("div");

            row.className = "cart-row";

            row.innerHTML = `
                <div>
                    <strong>${item.name}</strong><br>
                    ₹${item.price} each
                </div>

                <div class="quantity-controls">
                    <button aria-label="Decrease quantity">−</button>
                    <span>${item.quantity}</span>
                    <button aria-label="Increase quantity">+</button>
                    <button class="remove-btn">Remove</button>
                </div>

                <strong>₹${(item.price * item.quantity).toFixed(2)}</strong>
            `;

            const buttons = row.querySelectorAll("button");

            buttons[0].addEventListener("click", () =>
                changeQuantity(item.id, -1)
            );

            buttons[1].addEventListener("click", () =>
                changeQuantity(item.id, 1)
            );

            buttons[2].addEventListener("click", () =>
                removeItem(item.id)
            );

            cartItems.appendChild(row);
        });
    }

    updateBill();
}


// UPDATE BILL

function updateBill() {
    const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const discount = calculateDiscount(subtotal);
    const taxableAmount = subtotal - discount;
    const gst = calculateGST(taxableAmount);
    const finalTotal = taxableAmount + gst;

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discount.toFixed(2);

    document.getElementById("gst").textContent =
        "₹" + gst.toFixed(2);

    document.getElementById("finalTotal").textContent =
        "₹" + finalTotal.toFixed(2);
}


// CLEAR CART

document.getElementById("clearCartBtn").addEventListener("click", function() {
    cart = [];
    displayCart();

    document.getElementById("orderOutput").textContent =
        "Cart cleared.";
});


// PLACE ORDER

document.getElementById("placeOrderBtn").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }

    const confirmed = confirm("Do you want to place this order?");

    if (!confirmed) {
        document.getElementById("orderOutput").textContent =
            "Order cancelled.";
        return;
    }

    const customerName = prompt("Please enter your name:");

    if (customerName === null || customerName.trim() === "") {
        document.getElementById("orderOutput").textContent =
            "Order not placed: customer name is required.";
        return;
    }

    const total = document.getElementById("finalTotal").textContent;

    alert(
        "Order placed successfully! Thank you, " +
        customerName.trim() + "."
    );

    document.getElementById("orderOutput").textContent =
        "Order successful for " + customerName.trim() +
        ". Final bill: " + total;

    cart = [];
    displayCart();
});


// INITIALIZE MENU AND CART

displayFoodMenu();
displayCart();


// LIBRARY 1: TYPEWRITER.JS

if (window.Typewriter && document.getElementById("typingText")) {
    const typewriter = new Typewriter("#typingText", {
        loop: true,
        delay: 60
    });

    typewriter
        .typeString("Fresh food. Easy ordering.")
        .pauseFor(1500)
        .deleteAll()
        .typeString("Welcome to Campus Canteen!")
        .pauseFor(1500)
        .deleteAll()
        .start();
}


// LIBRARY 2: PARTICLES.JS

if (window.particlesJS && document.getElementById("particles-js")) {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 800
                }
            },

            color: {
                value: "#ffffff"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.5,
                random: false
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.3,
                width: 1
            },

            move: {
                enable: true,
                speed: 2,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },

        interactivity: {
            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 0.8
                    }
                },

                push: {
                    particles_nb: 4
                }
            }
        },

        retina_detect: true
    });
}
