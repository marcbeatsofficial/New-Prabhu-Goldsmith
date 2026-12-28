// ==========================================
// NEW PRABHU GOLDSMITH
// SUPABASE + JEWELLERY CATALOGUE
// ==========================================

const SUPABASE_URL = "https://kbzydkobdkplfieaiibz.supabase.co";
const SUPABASE_KEY = "PASTE_YOUR_SB_PUBLISHABLE_KEY_HERE";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

let currentUser = null;
let products = [];
let cart = JSON.parse(localStorage.getItem("np_cart") || "[]");
let currentFilter = "All";
let isSignup = false;


// ==========================================
// 16 CATALOGUE PRODUCTS
// ==========================================

const DEMO_PRODUCTS = [

    // GOLD

    {
        id: "demo-gold-01",
        product_code: "NP-G-001",
        name: "Traditional Gold Necklace",
        material: "Gold",
        category: "Necklaces",
        description: "Traditional statement necklace.",
        image_url: "https://images.unsplash.com/photo-1601121141461-920cb1993441?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-02",
        product_code: "NP-G-002",
        name: "Classic Gold Chain",
        material: "Gold",
        category: "Chains",
        description: "A timeless everyday chain style.",
        image_url: "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-03",
        product_code: "NP-G-003",
        name: "Gold Bangles",
        material: "Gold",
        category: "Bangles",
        description: "Elegant bangle design.",
        image_url: "https://images.unsplash.com/photo-1740567389909-b36e9cadbef9?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-04",
        product_code: "NP-G-004",
        name: "Gold Earrings",
        material: "Gold",
        category: "Earrings",
        description: "A refined pair of gold earrings.",
        image_url: "https://images.unsplash.com/photo-1705326454933-9685fc6888e1?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-05",
        product_code: "NP-G-005",
        name: "Gold Rings",
        material: "Gold",
        category: "Rings",
        description: "Classic gold ring inspiration.",
        image_url: "https://images.unsplash.com/photo-1705326455036-0fab8ecba04d?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-06",
        product_code: "NP-G-006",
        name: "Gold Bracelet",
        material: "Gold",
        category: "Bracelets",
        description: "Minimal gold bracelet style.",
        image_url: "https://images.unsplash.com/photo-1744472457504-f99a96ecbd3e?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-07",
        product_code: "NP-G-007",
        name: "Bridal Gold Jewellery",
        material: "Gold",
        category: "Bridal",
        description: "Traditional bridal jewellery inspiration.",
        image_url: "https://images.unsplash.com/photo-1788889488698-136eda40797a?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-gold-08",
        product_code: "NP-G-008",
        name: "Gold Pendant",
        material: "Gold",
        category: "Pendants",
        description: "A delicate gold pendant style.",
        image_url: "https://images.unsplash.com/photo-1771515411694-57fb626159d1?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },


    // SILVER

    {
        id: "demo-silver-01",
        product_code: "NP-S-001",
        name: "Silver Necklace",
        material: "Silver",
        category: "Necklaces",
        description: "Elegant silver necklace style.",
        image_url: "https://images.unsplash.com/photo-1558554745-e862ef8538bd?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-02",
        product_code: "NP-S-002",
        name: "Silver Chain",
        material: "Silver",
        category: "Chains",
        description: "Classic silver chain style.",
        image_url: "https://images.unsplash.com/photo-1585506172580-9564a524231f?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-03",
        product_code: "NP-S-003",
        name: "Silver Bangles",
        material: "Silver",
        category: "Bangles",
        description: "Silver bangle design inspiration.",
        image_url: "https://images.unsplash.com/photo-1744722093742-aad22c7fa68b?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-04",
        product_code: "NP-S-004",
        name: "Silver Earrings",
        material: "Silver",
        category: "Earrings",
        description: "Elegant silver earrings.",
        image_url: "https://images.unsplash.com/photo-1600101357740-24eeee9408fd?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-05",
        product_code: "NP-S-005",
        name: "Silver Rings",
        material: "Silver",
        category: "Rings",
        description: "Classic silver ring inspiration.",
        image_url: "https://images.unsplash.com/photo-1625516154587-04d0a0208ce5?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-06",
        product_code: "NP-S-006",
        name: "Silver Bracelet",
        material: "Silver",
        category: "Bracelets",
        description: "Simple silver bracelet style.",
        image_url: "https://images.unsplash.com/photo-1744722093742-aad22c7fa68b?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-07",
        product_code: "NP-S-007",
        name: "Silver Pendant",
        material: "Silver",
        category: "Pendants",
        description: "A subtle silver pendant style.",
        image_url: "https://images.unsplash.com/photo-1585506172580-9564a524231f?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    },

    {
        id: "demo-silver-08",
        product_code: "NP-S-008",
        name: "Silver Gemstone Ring",
        material: "Silver",
        category: "Gemstone Rings",
        description: "Silver gemstone ring inspiration.",
        image_url: "https://images.unsplash.com/photo-1775651966150-8a476032e612?auto=format&fit=crop&w=1000&q=85",
        availability: "Available"
    }

];


// ==========================================
// INITIALISE
// ==========================================

const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

document.addEventListener("DOMContentLoaded", async () => {
    setupNavigation();
    setupFilters();
    setupCartControls();
    setupAuth();
    setupForms();

    updateCart();

    await checkUser();
    await loadProducts();
});


// ==========================================
// AUTHENTICATION
// ==========================================

async function checkUser() {
    try {
        const { data, error } = await db.auth.getUser();

        if (error) throw error;

        currentUser = data?.user || null;

    } catch (error) {
        currentUser = null;
        console.warn("Could not check user:", error.message);
    }

    updateAccountButton();
}

function updateAccountButton() {
    const button = document.getElementById("accountBtn");

    button.textContent = currentUser
        ? "My Account"
        : "Sign in";
}

function setupAuth() {

    document.getElementById("accountBtn").addEventListener("click", async () => {

        await checkUser();

        document.getElementById("accountModal").classList.add("show");

        const signupFields = document.getElementById("signupFields");
        const logoutBtn = document.getElementById("logoutBtn");
        const switchBtn = document.getElementById("switchAuth");
        const authSubmit = document.getElementById("authSubmit");

        if (currentUser) {

            document.getElementById("authTitle").textContent = "You're signed in.";

            signupFields.classList.add("hidden");
            authSubmit.classList.add("hidden");
            switchBtn.classList.add("hidden");
            logoutBtn.classList.remove("hidden");

        } else {

            document.getElementById("authTitle").textContent = isSignup
                ? "Create your account."
                : "Your account.";

            signupFields.classList.toggle("hidden", !isSignup);
            authSubmit.classList.remove("hidden");
            switchBtn.classList.remove("hidden");
            logoutBtn.classList.add("hidden");
        }
    });


    document.getElementById("switchAuth").addEventListener("click", () => {

        isSignup = !isSignup;

        document.getElementById("signupFields")
            .classList.toggle("hidden", !isSignup);

        document.getElementById("authTitle").textContent =
            isSignup ? "Create your account." : "Your account.";

        document.getElementById("authSubmit").textContent =
            isSignup ? "Create Account" : "Sign In";

        document.getElementById("switchAuth").textContent =
            isSignup
                ? "Already have an account? Sign in"
                : "Create an account";
    });


    document.getElementById("authForm").addEventListener("submit", async event => {

        event.preventDefault();

        const form = event.target;
        const values = Object.fromEntries(new FormData(form));

        const message = document.getElementById("authMessage");

        message.textContent = "Please wait...";

        let result;

        if (isSignup) {

            result = await db.auth.signUp({
                email: values.email,
                password: values.password,
                options: {
                    data: {
                        full_name: values.full_name,
                        phone: values.phone
                    }
                }
            });

        } else {

            result = await db.auth.signInWithPassword({
                email: values.email,
                password: values.password
            });
        }

        if (result.error) {
            message.textContent = result.error.message;
            return;
        }

        if (isSignup && !result.data.session) {
            message.textContent =
                "Account created! Check your email to confirm your account before signing in.";
            return;
        }

        currentUser = result.data.user;

        updateAccountButton();

        message.textContent = "Successfully signed in!";

        setTimeout(() => {
            document.getElementById("accountModal").classList.remove("show");
            form.reset();
        }, 900);
    });


    document.getElementById("logoutBtn").addEventListener("click", async () => {

        const { error } = await db.auth.signOut();

        if (error) {
            alert(error.message);
            return;
        }

        currentUser = null;

        updateAccountButton();

        document.getElementById("accountModal").classList.remove("show");
    });
}


// ==========================================
// LOAD PRODUCTS
// ==========================================

async function loadProducts() {

    productGrid.innerHTML =
        '<p class="loading">Loading collection...</p>';

    try {

        const { data, error } = await db
            .from("products")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;

        products = data && data.length
            ? data
            : DEMO_PRODUCTS;

    } catch (error) {

        console.warn("Using built-in catalogue:", error.message);

        products = DEMO_PRODUCTS;
    }

    displayProducts();
}


function displayProducts() {

    const filtered = currentFilter === "All"
        ? products
        : products.filter(product =>
            String(product.material || "").toLowerCase() === currentFilter.toLowerCase()
        );

    if (!filtered.length) {

        productGrid.innerHTML =
            "<p>No products available in this collection yet.</p>";

        return;
    }

    productGrid.innerHTML = filtered.map(product => `

        <article class="product-card">

            <div class="product-image">

                <img
                    src="${escapeHTML(product.image_url || "")}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1601121141461-920cb1993441?auto=format&fit=crop&w=1000&q=80';"
                >

            </div>

            <div class="product-info">

                <h3>${escapeHTML(product.name)}</h3>

                <p>
                    ${escapeHTML(product.material)}
                    ·
                    ${escapeHTML(product.category)}
                </p>

                <p>${escapeHTML(product.description || "")}</p>

                <p class="availability">
                    ${escapeHTML(product.availability || "Available")}
                </p>

                <button
                    class="add-btn"
                    onclick="addToCart('${escapeHTML(product.id)}')"
                    ${product.availability === "Out of Stock" ? "disabled" : ""}
                >
                    Add to Enquiry Bag
                </button>

            </div>

        </article>

    `).join("");
}


// ==========================================
// FILTERS
// ==========================================

function setupFilters() {

    document.querySelectorAll(".filter").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".filter").forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            currentFilter = button.dataset.filter;

            displayProducts();
        });
    });


    document.querySelectorAll(".category-card").forEach(card => {

        card.addEventListener("click", () => {

            if (!card.dataset.category) return;

            currentFilter = card.dataset.category;

            document.querySelectorAll(".filter").forEach(button => {

                button.classList.toggle(
                    "active",
                    button.dataset.filter === currentFilter
                );
            });

            displayProducts();
        });
    });
}


// ==========================================
// ENQUIRY CART
// ==========================================

function saveCart() {

    localStorage.setItem("np_cart", JSON.stringify(cart));

    updateCart();
}


function addToCart(id) {

    const product = products.find(item =>
        String(item.id) === String(id)
    );

    if (!product) return;

    const existing = cart.find(item =>
        String(item.id) === String(id)
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: product.id,
            isDemo: String(product.id).startsWith("demo-"),
            name: product.name,
            code: product.product_code,
            quantity: 1,
            instructions: ""
        });
    }

    saveCart();

    alert("Added to your enquiry bag!");
}


function removeFromCart(id) {

    cart = cart.filter(item =>
        String(item.id) !== String(id)
    );

    saveCart();
}


function changeQuantity(id, quantity) {

    const item = cart.find(entry =>
        String(entry.id) === String(id)
    );

    if (!item) return;

    item.quantity = Math.max(1, Number(quantity) || 1);

    saveCart();
}


function updateInstructions(id, instructions) {

    const item = cart.find(entry =>
        String(entry.id) === String(id)
    );

    if (!item) return;

    item.instructions = instructions;

    localStorage.setItem("np_cart", JSON.stringify(cart));
}


function updateCart() {

    document.getElementById("cartCount").textContent =
        cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    const container = document.getElementById("cartItems");

    if (!cart.length) {

        container.innerHTML = "<p>Your enquiry bag is empty.</p>";

        return;
    }

    container.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>

                <h3>${escapeHTML(item.name)}</h3>

                <small>
                    Code: ${escapeHTML(item.code || "N/A")}
                </small>

                <input
                    class="quantity-input"
                    type="number"
                    min="1"
                    value="${Number(item.quantity) || 1}"
                    onchange="changeQuantity('${escapeHTML(item.id)}', this.value)"
                    aria-label="Quantity"
                >

                <input
                    type="text"
                    placeholder="Special instructions"
                    value="${escapeHTML(item.instructions || "")}"
                    onchange="updateInstructions('${escapeHTML(item.id)}', this.value)"
                    aria-label="Special instructions"
                >

            </div>

            <button
                class="remove-btn"
                onclick="removeFromCart('${escapeHTML(item.id)}')"
            >
                Remove
            </button>

        </div>

    `).join("");
}


function setupCartControls() {

    document.getElementById("cartBtn")
        .addEventListener("click", openCart);

    document.getElementById("closeCart")
        .addEventListener("click", closeCart);

    overlay.addEventListener("click", closeCart);


    // ==========================================
// SEND ENQUIRY DIRECTLY TO WHATSAPP
// ==========================================

document.getElementById("checkoutBtn").addEventListener("click", () => {
    if (!cart.length) {
        alert("Your enquiry bag is empty.");
        return;
    }

    let message = "Hello New Prabhu Goldsmith! I'd like to enquire about these products:\n\n";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}\n`;
        message += `Product Code: ${item.code || "N/A"}\n`;
        message += `Quantity: ${item.quantity}\n`;

        if (item.instructions) {
            message += `Instructions: ${item.instructions}\n`;
        }

        message += "\n";
    });

    message += "Please share the prices and availability. Thank you!";

    const whatsappURL =
        `https://wa.me/919448162376?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});
}


function openCart() {

    cartDrawer.classList.add("show");

    overlay.classList.add("show");
}


function closeCart() {

    cartDrawer.classList.remove("show");

    overlay.classList.remove("show");
}


// ==========================================
// FORMS
// ==========================================

function setupForms() {

    document.getElementById("checkoutForm")
        .addEventListener("submit", async event => {

            event.preventDefault();

            await submitProductEnquiry(event.target);
        });


    document.getElementById("customForm")
        .addEventListener("submit", async event => {

            event.preventDefault();

            await submitCustomRequest(event.target);
        });


    document.getElementById("contactForm")
        .addEventListener("submit", async event => {

            event.preventDefault();

            await submitContactEnquiry(event.target);
        });
}


// ==========================================
// SUBMIT PRODUCT ENQUIRY
// ==========================================

async function submitProductEnquiry(form) {

    await checkUser();

    if (!currentUser || !cart.length) return;

    const values = Object.fromEntries(new FormData(form));

    const message = document.getElementById("checkoutMessage");

    message.textContent = "Submitting your enquiry...";

    const { data: enquiry, error } = await db
        .from("enquiries")
        .insert({
            customer_id: currentUser.id,
            customer_name: values.name,
            phone: values.phone,
            email: values.email || currentUser.email,
            message: values.message
        })
        .select()
        .single();

    if (error) {

        message.textContent = error.message;

        return;
    }

    const items = cart.map(item => ({

        enquiry_id: enquiry.id,

        // Demo catalogue entries are not database product records.
        // product_id is nullable in the supplied SQL schema.
        product_id:
            item.isDemo || String(item.id).startsWith("demo-")
                ? null
                : item.id,

        product_name: item.name,
        product_code: item.code,
        quantity: item.quantity,
        special_instructions: item.instructions || ""

    }));

    const { error: itemError } = await db
        .from("enquiry_items")
        .insert(items);

    if (itemError) {

        message.textContent =
            "Your enquiry was created, but product details could not be saved. Please contact the shop.";

        console.error(itemError);

        return;
    }

    cart = [];

    saveCart();

    message.textContent =
        `Enquiry submitted! Reference: ${enquiry.reference_number}`;

    form.reset();

    setTimeout(() => {

        document.getElementById("checkoutModal")
            .classList.remove("show");

        message.textContent = "";

    }, 3500);
}


// ==========================================
// CUSTOM JEWELLERY REQUEST
// ==========================================

async function submitCustomRequest(form) {

    await checkUser();

    if (!currentUser) {

        alert("Please sign in before submitting a custom design request.");

        document.getElementById("accountBtn").click();

        return;
    }

    const values = Object.fromEntries(new FormData(form));

    const message = document.getElementById("customMessage");

    message.textContent = "Submitting your request...";

    let imagePath = null;

    const file = form.elements.reference.files[0];

    if (file) {

        if (!file.type.startsWith("image/")) {

            message.textContent = "Please select an image file.";

            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            message.textContent = "Image must be smaller than 5 MB.";

            return;
        }

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

        imagePath =
            `${currentUser.id}/${crypto.randomUUID()}-${safeName}`;

        const { error: uploadError } = await db.storage
            .from("custom-designs")
            .upload(imagePath, file);

        if (uploadError) {

            message.textContent =
                "Image upload failed. Check your custom-designs storage bucket and permissions.";

            console.error(uploadError);

            return;
        }
    }

    const { error } = await db
        .from("custom_requests")
        .insert({
            customer_id: currentUser.id,
            name: values.name,
            phone: values.phone,
            material: values.material,
            description: values.description,
            quantity: Number(values.quantity),
            image_url: imagePath,
            special_requirements: values.special_requirements || ""
        });

    if (error) {

        message.textContent = error.message;

        console.error(error);

        return;
    }

    message.textContent =
        "Your custom design request has been submitted successfully!";

    form.reset();
}


// ==========================================
// CONTACT ENQUIRY
// ==========================================

async function submitContactEnquiry(form) {

    await checkUser();

    if (!currentUser) {

        alert("Please sign in before submitting an enquiry.");

        document.getElementById("accountBtn").click();

        return;
    }

    const values = Object.fromEntries(new FormData(form));

    const message = document.getElementById("contactMessage");

    message.textContent = "Sending enquiry...";

    const { error } = await db
        .from("enquiries")
        .insert({
            customer_id: currentUser.id,
            customer_name: values.name,
            phone: values.phone,
            email: values.email || currentUser.email,
            message: values.message
        });

    if (error) {

        message.textContent = error.message;

        return;
    }

    message.textContent =
        "Your enquiry has been submitted successfully!";

    form.reset();
}


// ==========================================
// NAVIGATION AND MODALS
// ==========================================

function setupNavigation() {

    document.getElementById("menuBtn")
        .addEventListener("click", () => {

            document.querySelector("nav")
                .classList.toggle("open");
        });


    document.querySelectorAll("nav a").forEach(link => {

        link.addEventListener("click", () => {

            document.querySelector("nav")
                .classList.remove("open");
        });
    });


    document.querySelectorAll("[data-close]").forEach(button => {

        button.addEventListener("click", () => {

            document.getElementById(button.dataset.close)
                .classList.remove("show");
        });
    });


    document.querySelectorAll(".modal").forEach(modal => {

        modal.addEventListener("click", event => {

            if (event.target === modal) {

                modal.classList.remove("show");
            }
        });
    });
}


// ==========================================
// HTML ESCAPING
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"

    })[character]);
}