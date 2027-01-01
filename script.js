
// Sample product information

const products = [

    {
        name: "Engineering Mathematics",
        category: "Books",
        price: 250,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500"
    },

    {
        name: "Scientific Calculator",
        category: "Electronics",
        price: 450,
        image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=500"
    },

    {
        name: "College Backpack",
        category: "Accessories",
        price: 500,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },

    {
        name: "Notebook Set",
        category: "Stationery",
        price: 120,
        image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500"
    }

];


// Get HTML elements

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const noResults =
    document.getElementById("noResults");

const categoryButtons =
    document.querySelectorAll(".category-card");


// Selected category

let selectedCategory = "All";


// Display products

function displayProducts(items) {

    productContainer.innerHTML = "";

    if (items.length === 0) {

        noResults.hidden = false;
        return;

    }

    noResults.hidden = true;

    items.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img src="${product.image}"
                 alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-category">
                    ${product.category}
                </p>

                <p class="product-price">
                    ₹${product.price}
                </p>

            </div>

        `;

        productContainer.appendChild(card);

    });

}


// Search and category filter

function filterProducts() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const filtered = products.filter(function(product) {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filtered);

}


// Search button

searchButton.addEventListener("click", filterProducts);


// Search while typing

searchInput.addEventListener("input", filterProducts);


// Category buttons

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory =
            button.getAttribute("data-category");

        filterProducts();

    });

});


// Display all products initially

displayProducts(products);
