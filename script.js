const searchBox = document.querySelector(".searchBox");
const searchInput = document.querySelector(".search-input");
const recipeContainer = document.querySelector(".recipe-container");

const recipePopup = document.querySelector(".recipe-popup");
const recipeDetailsContent = document.querySelector(".recipe-details-content");
const closeBtn = document.querySelector(".close-btn");


const fetchRecipes = async (query) => {

  recipeContainer.innerHTML = "<h2>Fetching Recipes...</h2>";

  try {

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );

    const data = await response.json();

    recipeContainer.innerHTML = "";

    if (!data.meals) {
      recipeContainer.innerHTML = `<h2>No recipes found</h2>`;
      return;
    }

    data.meals.forEach(meal => {

      const recipeDiv = document.createElement("div");
      recipeDiv.classList.add("recipe");

      recipeDiv.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

        <h3>${meal.strMeal}</h3>

        <p><strong>${meal.strArea}</strong> Dish</p>

        <p>Belongs to <strong>${meal.strCategory}</strong></p>
      `;

      const button = document.createElement("button");
      button.textContent = "View Recipe";

      recipeDiv.appendChild(button);

      button.addEventListener("click", () => {
        openRecipePopup(meal);
      });

      recipeContainer.appendChild(recipeDiv);

    });

  } catch (error) {

    recipeContainer.innerHTML = `
      <h2>Error in fetching recipes...</h2>
    `;

  }

};

const fetchIngredients = (meal) => {

  let ingredientsList = "";

  for (let i = 1; i <= 20; i++) {

    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {

      ingredientsList += `
        <li>${measure} ${ingredient}</li>
      `;

    }

  }

  return ingredientsList;

};

const openRecipePopup = (meal) => {

  recipeDetailsContent.innerHTML = `
  
    <h2 class="recipeName">${meal.strMeal}</h2>

    <h3>Ingredients:</h3>

    <ul class="ingredientList">
      ${fetchIngredients(meal)}
    </ul>

    <div>
      <h3>Instructions:</h3>

      <p class="recipeInstructions">
        ${meal.strInstructions}
      </p>
    </div>

  `;

  recipePopup.style.display = "block";

};



closeBtn.addEventListener("click", () => {
  recipePopup.style.display = "none";
});



searchBox.addEventListener("submit", (e) => {

  e.preventDefault();

  const searchInputValue = searchInput.value.trim();

  if (searchInputValue !== "") {

    fetchRecipes(searchInputValue);

  }

});