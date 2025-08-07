let products = [
    { name: "Smartphone", category: "electronics", price: 30000, image: "images/smartphone.jpg" },
    { name: "Laptop", category: "electronics", price: 80000, image: "images/laptop.jpg" },
    { name: "T-Shirt", category: "fashion", price: 700, image: "images/tshirt.jpg" },
    { name: "Jeans", category: "fashion", price: 4000, image: "images/jeans.jpg" }
];

function displayProducts(list) {
    let productList = document.getElementById("productList");
    if (productList) {
        productList.innerHTML = "";
        list.forEach(p => {
            let div = document.createElement("div");
            div.className = "product";
            div.innerHTML = `
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
            `;
            productList.appendChild(div);
        });
    }
}

function applyFilters() {
    let category = document.getElementById("categoryFilter").value;
    let sort = document.getElementById("priceSort").value;

    let filtered = category === "all" ? products : products.filter(p => p.category === category);

    if (sort === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}

// Initial load
displayProducts(products);
