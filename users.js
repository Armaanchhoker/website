const container = document.getElementById("usersContainer");
const search = document.getElementById("search");
const gender = document.getElementById("gender");
const sort = document.getElementById("sort");
const loader = document.getElementById("loader");

let users = [];

// Show loader before fetching
loader.style.display = "block";

fetch("https://dummyjson.com/users")
    .then(res => res.json())
    .then(data => {

        // Hide loader after data is loaded
        loader.style.display = "none";

        users = data.users;
        displayUsers(users);
    })
    .catch(() => {

        // Hide loader if an error occurs
        loader.style.display = "none";

        container.innerHTML = "<h2>Unable to fetch data.</h2>";
    });

function displayUsers(data) {

    container.innerHTML = "";

    data.forEach(user => {

        container.innerHTML += `

        <div class="card">

        <img src="${user.image}" width="100%">

        <h3>${user.firstName} ${user.lastName}</h3>

        <p>Email : ${user.email}</p>

        <p>Phone : ${user.phone}</p>

        <p>Gender : ${user.gender}</p>

        <p>Company : ${user.company.name}</p>

        </div>

        `;

    });

}

function filterUsers() {

    let data = [...users];

    // Search
    data = data.filter(user =>
        user.firstName.toLowerCase().includes(search.value.toLowerCase())
    );

    // Gender Filter
    if (gender.value != "all") {
        data = data.filter(user => user.gender === gender.value);
    }

    // Sorting
    if (sort.value == "az") {
        data.sort((a, b) => a.firstName.localeCompare(b.firstName));
    }

    if (sort.value == "za") {
        data.sort((a, b) => b.firstName.localeCompare(a.firstName));
    }

    // 👇 ADD THIS HERE
    if (data.length === 0) {
        container.innerHTML = "<h2>No Data Found 😔</h2>";
        return;
    }

    displayUsers(data);

}

search.addEventListener("input", filterUsers);
gender.addEventListener("change", filterUsers);
sort.addEventListener("change", filterUsers);