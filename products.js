const container = document.getElementById("productsContainer");
const search = document.getElementById("search");
const gender = document.getElementById("gender");
const sort = document.getElementById("sort");
const loader = document.getElementById("loader");

let users = [];

// Show loader before fetching
loader.style.display = "block";

fetch("https://dummyjson.com/products")
    .then(res => res.json())
    .then(data => {

        // Hide loader after data is loaded
        loader.style.display = "none";

        products = data.products;
        displayProducts(products);
    })
    .catch(() => {

        // Hide loader if an error occurs
        loader.style.display = "none";

        container.innerHTML = "<h2>Unable to fetch products.</h2>";
    });

function displayProducts(data) {

    container.innerHTML = "";

    data.forEach(product => {

        container.innerHTML += `
        <div class="card">

            <img src="${product.thumbnail}" width="100%">

            <h3>${product.title}</h3>

            <p><strong>Price:</strong> $${product.price}</p>

            <p><strong>Rating:</strong> ${product.rating}</p>

            <p><strong>Brand:</strong> ${product.brand}</p>

            <p><strong>Category:</strong> ${product.category}</p>

        </div>
        `;

    });

}

function filterProducts(){

    let data = [...products];

    // Search
    data = data.filter(product =>
        product.title.toLowerCase().includes(search.value.toLowerCase())
    );

    // Category Filter
    if(category.value !== "all"){
        data = data.filter(product => product.category === category.value);
    }

    // Sort
    if(sort.value === "low"){
        data.sort((a,b)=>a.price-b.price);
    }

    if(sort.value === "high"){
        data.sort((a,b)=>b.price-a.price);
    }

    // No Data Found
    if(data.length === 0){
        container.innerHTML = "<h2>No Data Found 😔</h2>";
        return;
    }

    displayProducts(data);
}

search.addEventListener("input", filterProducts);
category.addEventListener("change", filterProducts);
sort.addEventListener("change", filterProducts);