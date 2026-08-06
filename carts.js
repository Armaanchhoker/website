const container = document.getElementById("cartsContainer");
const search = document.getElementById("search");

const sort = document.getElementById("sort");
const loader = document.getElementById("loader");

let carts = [];

// Show loader before fetching
loader.style.display = "block";

fetch("https://dummyjson.com/carts")
    .then(res => res.json())
    .then(data => {

        // Hide loader after data is loaded
        loader.style.display = "none";

        carts = data.carts;
        displayCarts(carts);
    })
    .catch(() => {

        // Hide loader if an error occurs
        loader.style.display = "none";

        container.innerHTML = "<h2>Unable to fetch carts.</h2>";
    });
function displayCarts(data) {

    container.innerHTML = "";

    data.forEach(cart => {

        cart.products.forEach(product => {

            container.innerHTML += `
                <div class="card">

                    <img src="${product.thumbnail}" alt="${product.title}">

                    <h3>${product.title}</h3>

                    <p><strong>User ID:</strong> ${cart.userId}</p>

                    <p><strong>Price:</strong> $${product.price}</p>

                    <p><strong>Quantity:</strong> ${product.quantity}</p>

                    <p><strong>Total:</strong> $${product.total}</p>

                </div>
            `;

        });

    });

}
function filterCarts() {

    let data = [...carts];

    if (search.value !== "") {
        data = data.filter(cart =>
            cart.userId == search.value
        );
    }

    if (sort.value === "low") {
        data.sort((a, b) => a.total - b.total);
    }

    if (sort.value === "high") {
        data.sort((a, b) => b.total - a.total);
    }

    if (data.length === 0) {
        container.innerHTML = "<h2>No Data Found 😔</h2>";
        return;
    }

    displayCarts(data);
}

search.addEventListener("input", filterCarts);
sort.addEventListener("change", filterCarts);