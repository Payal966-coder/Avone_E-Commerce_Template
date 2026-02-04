// navbar transparency code

window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
        navbar.classList.remove("transparent");
    } else {
        navbar.classList.add("transparent");
        navbar.classList.remove("scrolled");
    }
});


// navbar end


        function toggleMenu() {
            document.getElementById('slideMenu').classList.add('active');
        }

        function toggleMenuclose() {
            document.getElementById('slideMenu').classList.remove('active');
        }

// added to cart js

document.addEventListener("DOMContentLoaded", () => {
    const cart = [];
    const cartCounter = document.getElementById("cartCounter");

    document.querySelectorAll(".cart").forEach((button, index) => {
        button.addEventListener("click", () => {
            const product = document.querySelectorAll(".product")[index];
            const productName = product.querySelector(".text-center").textContent.trim();
            const productPrice = parseFloat(product.querySelector(".text-center:nth-of-type(2)").textContent.replace("$", ""));
            const productImage = product.querySelector("img").src;

            addToCart({ name: productName, price: productPrice, image: productImage });
        });
    });

    function addToCart(product) {
        let existingItem = cart.find(item => item.name === product.name && item.image === product.image);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCartUI();
    }

    function updateCartUI() {
        const cartContainer = document.getElementById("slideMenu");
        let cartItemsContainer = cartContainer.querySelector(".cart-items");

        if (!cartItemsContainer) {
            cartItemsContainer = document.createElement("div");
            cartItemsContainer.classList.add("cart-items");
            cartContainer.insertBefore(cartItemsContainer, cartContainer.querySelector(".total"));
        }

        cartItemsContainer.innerHTML = "";
        cart.forEach((item, index) => {
            const cartItem = document.createElement("div");
            cartItem.classList.add("cart-item");
            cartItem.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #ddd;";

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" style="width: 120px; height: 150px;">
                <div style="flex: 1; margin-left: 10px;">
                    <p style="margin: 0; font-weight: bold;">${item.name}</p>
                    <p style="margin: 0; color: gray;">$${item.price.toFixed(2)}</p>
                </div>
                <div style="display: flex; align-items:center; border:1px solid black; width:80px;border-radius:10px; text-align:center; margin-top:5%;">
                    <button class="qty-btn" data-index="${index}" data-change="-1" style="border:none; background: none; font-size: 18px; margin-left:15px;">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" data-index="${index}" data-change="1" style="border: none; background: none; font-size: 18px;">+</button>
                </div>
                <button class="remove-btn" data-index="${index}" style="background: none; border: none; cursor: pointer; color: red; margin-bottom:32%; font-size:30px;">&times;</button>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        document.querySelectorAll(".qty-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const index = event.target.dataset.index;
                const change = parseInt(event.target.dataset.change);
                updateQuantity(index, change);
            });
        });

        document.querySelectorAll(".remove-btn").forEach(button => {
            button.addEventListener("click", (event) => {
                const index = event.target.dataset.index;
                removeFromCart(index);
            });
        });

        updateTotal();
        updateCounter();
    }

    function updateQuantity(index, change) {
        if (cart[index].quantity + change > 0) {
            cart[index].quantity += change;
        } else {
            cart.splice(index, 1);
        }
        updateCartUI();
    }

    function updateTotal() {
        const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        document.getElementById("totalPrice").textContent = `$${totalPrice.toFixed(2)}`;
    }

    function updateCounter() {
        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCounter.textContent = totalItems;
        cartCounter.style.display = totalItems > 0 ? "inline-block" : "none";
    }

    function removeFromCart(index) {
        cart.splice(index, 1);
        updateCartUI();
    }
});


        // popup code

        function showOrderSuccessPopup() {
            // Create the popup container
            let popup = document.createElement("div");
            popup.id = "orderSuccessPopup";
            popup.style.position = "fixed";
            popup.style.top = "50%";
            popup.style.left = "50%";
            popup.style.transform = "translate(-50%, -50%)";
            popup.style.background = "white";
            popup.style.padding = "20px";
            popup.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.2)";
            popup.style.borderRadius = "10px";
            popup.style.zIndex = "1000";
            popup.style.textAlign = "center";
            popup.style.fontFamily = " font-family:'Times New Roman', Times, serif;";
        
            // Add message
            popup.innerHTML = `<h3>Added To Cart Successfully!</h3>`;
        
            // Add close button
            let closeButton = document.createElement("button");
            closeButton.innerText = "OK";
            closeButton.style.marginTop = "10px";
            closeButton.style.padding = "5px 10px";
            closeButton.style.border = "none";
            closeButton.style.background = "#28a745";
            closeButton.style.color = "white";
            closeButton.style.borderRadius = "5px";
            closeButton.style.cursor = "pointer";
            closeButton.style.fontFamily = " font-family:'Times New Roman', Times, serif;";
            
            closeButton.onclick = function() {
                document.body.removeChild(popup);
            };
        
            popup.appendChild(closeButton);
            document.body.appendChild(popup);
        }


//    order place popup code
function showOrderPlacedPopup() {
    document.getElementById("orderPopup").style.display = "block";
    
    let cartItems = document.getElementsByClassName("cart-item");
    while (cartItems.length > 0) {
        cartItems[0].remove();
    }
    document.getElementById("totalPrice").innerHTML = "$0.00";
}

function closePopup() {
    document.getElementById("orderPopup").style.display = "none";
}


