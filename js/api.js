import { MEALDB_BASE } from "./config.js";

//get a list of meals that use one ingredient
export async function searchByIngredient(ingredient) {
  const name = ingredient.trim().toLowerCase().replaceAll(" ", "_");
  const response = await fetch(`${MEALDB_BASE}/filter.php?i=${name}`);
  const data = await response.json();

  if (data.meals === null) {
    return [];
  }
  return data.meals;
}

export async function getRecipe(id) {
  const response = await fetch(`${MEALDB_BASE}/lookup.php?i=${id}`);
  const data = await response.json();
  return data.meals[0];
}

export function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal["strIngredient" + i];
    const measure = meal["strMeasure" + i] || "";
    if (name && name.trim() !== "") {
      list.push(measure + " " + name);
    }
  }
  return list;
}

//get all ingredient names for autocomplete
export async function getIngredientList() {
  const saved = localStorage.getItem("ingredientList");
  if (saved) {
    return JSON.parse(saved);
  }

  const response = await fetch(`${MEALDB_BASE}/list.php?i=list`);
  const data = await response.json();

  const names = [];
  for (const item of data.meals) {
    names.push(item.strIngredient);
  }

  localStorage.setItem("ingredientList", JSON.stringify(names));
  return names;
}

