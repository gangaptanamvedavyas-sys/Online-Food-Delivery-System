const button = document.getElementById("loadBtn");

button.addEventListener("click", loadRestaurants);

async function loadRestaurants() {

    const restaurantList =
        document.getElementById("restaurantList");

    try {

        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load data");
        }

        const restaurants = await response.json();

        restaurantList.innerHTML = "";

        restaurants.forEach(restaurant => {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h2>${restaurant.name}</h2>

                <p>
                    <b>Category:</b>
                    ${restaurant.category}
                </p>

                <p>
                    <b>Location:</b>
                    ${restaurant.location}
                </p>
            `;

            restaurantList.appendChild(div);

        });

    } catch (error) {

        restaurantList.innerHTML =
            "<h3>Unable to load restaurants!</h3>";

        console.error(error);

    }
}