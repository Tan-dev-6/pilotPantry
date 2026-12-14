import { searchByIngredient, getRecipe, getIngredients, getIngredientList } from "./api.js";
import { saveRecipe, getSavedRecipes } from "./db.js";
import { setStatus, renderOptions, renderResults, renderSaved, showBoardMessage, renderDetails } from "./ui.js";

const searchForm = document.querySelector("#search-form");
const input = document.querySelector("#ingredient-input");
const dialog = document.querySelector("#recipe-dialog");
const saveForm = document.querySelector("#save-form");

let currentMeal = null; //recipe open in the popup

//get recipes from the API
searchForm.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page reloading
  const ingredient = input.value.trim();
  setStatus("Searching...", false);

  try {
    const meals = await searchByIngredient(ingredient);
    renderResults(meals, ingredient, openRecipe);

    if (meals.length === 0) {
      setStatus(`No recipes found for "${ingredient}". Try another ingredient.`, false);
      return;
    }

    setStatus(`${meals.length} recipes found.`, false);

    localStorage.setItem("lastSearch", JSON.stringify({ ingredient: ingredient, meals: meals }));
  } catch (error) {
    const lastSearch = JSON.parse(localStorage.getItem("lastSearch"));

    if (lastSearch) {
      renderResults(lastSearch.meals, lastSearch.ingredient, openRecipe);
      setStatus(`You seem to be offline. Showing your last search: "${lastSearch.ingredient}".`, true);
    } else {
      renderResults([], ingredient, openRecipe);
      setStatus("Could not reach the recipe service. Please try again.", true);
    }
  }
});

//show the full recipe in the popup
async function openRecipe(id) {
  try {
    currentMeal = await getRecipe(id);
    renderDetails(currentMeal, getIngredients(currentMeal));
    dialog.showModal();
  } catch (error) {
    setStatus("Could not load that recipe. Check your internet connection.", true);
  }
}

document.querySelector("#close-btn").addEventListener("click", function () {
  dialog.close();
});

//add a record to the database
saveForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  try {
    await saveRecipe({
      nickname: document.querySelector("#nickname").value.trim(),
      note: document.querySelector("#note").value.trim(),
      meal_id: currentMeal.idMeal,
      meal_name: currentMeal.strMeal,
      meal_thumb: currentMeal.strMealThumb,
    });
    saveForm.reset();
    dialog.close();
    loadSaved();
  } catch (error) {
    alert("Save failed: " + error.message);
  }
});

//get saved records from the database 
async function loadSaved() {
  try {
    const records = await getSavedRecipes();
    renderSaved(records, openRecipe);
  } catch (error) {
    showBoardMessage("Community board unavailable right now.");
  }
}

//fill the suggestion list
async function loadAutocomplete() {
  try {
    const names = await getIngredientList();
    renderOptions(names);
  } catch (error) {
  }
}
loadAutocomplete();
loadSaved();
