const API_KEY = "432a9da7-8190-45d8-8aaa-7a7d637af27c";

const foodsContainer = document.getElementById("foods");
const searchInput = document.getElementById("search");

async function getFoods(query = "pizza") {

    const response = await fetch(
        `https://forkify-api.herokuapp.com/api/search?q=${query}`
    );

    const data = await response.json();

    displayFoods(data.recipes);

}

function displayFoods(recipes){

    foodsContainer.innerHTML = "";

    recipes.forEach(recipe=>{

        foodsContainer.innerHTML += `

        <div class="card">

            <img src="${recipe.image_url}" alt="">

            <div class="info">

                <h3>${recipe.title}</h3>

                <p>${recipe.publisher}</p>

            </div>

        </div>

        `;

    });

}

getFoods();

searchInput.addEventListener("keyup",(e)=>{

    if(e.key==="Enter"){

        getFoods(searchInput.value);

    }

});