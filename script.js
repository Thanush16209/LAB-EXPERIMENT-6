
const loadBtn = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");
const status = document.getElementById("status");
const errorMessage = document.getElementById("errorMessage");
const categoryFilter = document.getElementById("categoryFilter");

let restaurantData = [];

// Fetch restaurant information
async function loadRestaurants() {

    try {
        loadBtn.disabled = true;
        categoryFilter.disabled = true;

        restaurantList.setAttribute("aria-busy", "true");

        status.textContent = "Loading restaurants...";
        errorMessage.textContent = "";

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Unable to retrieve restaurant data.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid restaurant data.");
        }

        restaurantData = data;

        categoryFilter.value = "All";
        categoryFilter.disabled = false;

        displayRestaurants(restaurantData);

        status.textContent =
            restaurantData.length + " restaurants loaded successfully.";

    } catch (error) {

        restaurantData = [];

        restaurantList.replaceChildren();

        status.textContent = "Restaurant loading failed.";

        errorMessage.textContent =
            "Error: " + error.message;

    } finally {

        loadBtn.disabled = false;

        restaurantList.setAttribute("aria-busy", "false");
    }
}


// Display restaurant details
function displayRestaurants(restaurants) {

    restaurantList.replaceChildren();

    if (restaurants.length === 0) {

        const message = document.createElement("p");

        message.textContent = "No restaurants found.";

        restaurantList.appendChild(message);

        return;
    }

    restaurants.forEach(restaurant => {

        const card = document.createElement("article");

        card.className = "restaurant-card";

        const heading = document.createElement("h3");

        heading.textContent = restaurant.name;

        const category = document.createElement("p");

        category.textContent =
            "Food Category: " + restaurant.category;

        const location = document.createElement("p");

        location.textContent =
            "Location: " + restaurant.location;

        card.append(heading, category, location);

        restaurantList.appendChild(card);

    });
}


// Filter restaurants by category
categoryFilter.addEventListener("change", function() {

    const selectedCategory = categoryFilter.value;

    const filteredRestaurants =
        selectedCategory === "All"
            ? restaurantData
            : restaurantData.filter(restaurant =>
                restaurant.category === selectedCategory
            );

    displayRestaurants(filteredRestaurants);

    status.textContent =
        filteredRestaurants.length + " restaurants displayed.";

});


// Load button event
loadBtn.addEventListener("click", loadRestaurants);
