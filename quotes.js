const container = document.getElementById("quotesContainer");
const search = document.getElementById("search");

const sort = document.getElementById("sort");
const loader = document.getElementById("loader");

let quotes = [];

// Show loader before fetching
loader.style.display = "block";

fetch("https://dummyjson.com/quotes")
    .then(res => res.json())
    .then(data => {

        // Hide loader after data is loaded
        loader.style.display = "none";

        quotes = data.quotes;
        displayQuotes(quotes);
    })
    .catch(() => {

        // Hide loader if an error occurs
        loader.style.display = "none";

        container.innerHTML = "<h2>Unable to fetch quotes.</h2>";
    });

function displayQuotes(data) {

    container.innerHTML = "";

    data.forEach(item => {

        container.innerHTML += `
        <div class="card">

            <h3>${item.author}</h3>

            <p style="margin-top:15px;">
                "${item.quote}"
            </p>

        </div>
        `;

    });

}
function filterQuotes(){

    let data = [...quotes];

    // Search
    data = data.filter(item =>
        item.author.toLowerCase().includes(search.value.toLowerCase())
    );

    // Sort
    if(sort.value === "az"){
        data.sort((a,b)=>a.author.localeCompare(b.author));
    }

    if(sort.value === "za"){
        data.sort((a,b)=>b.author.localeCompare(a.author));
    }

    // No Data Found
    if(data.length === 0){
        container.innerHTML = "<h2>No Data Found 😔</h2>";
        return;
    }

    displayQuotes(data);
}

search.addEventListener("input", filterQuotes);
sort.addEventListener("change", filterQuotes);