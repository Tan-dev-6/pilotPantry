// Everything that draws on the screen lives in this file

// Show a message under the search box (red if it is an error)
export function setStatus(message, isError) {
  const status = document.querySelector("#status");
  status.textContent = message;
  if (isError) {
    status.classList.add("error");
  } else {
    status.classList.remove("error");
  }
}

// Fill the autocomplete list
export function renderOptions(names) {
  let options = "";
  for (const name of names) {
    options += `<option value="${name}">`;
  }
  document.querySelector("#ingredient-options").innerHTML = options;
}

// Make one card (used for search results AND saved recipes)
// onOpen is the function to run when "View recipe" is clicked
function createCard(id, title, image, text, onOpen) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <img src="${image}" alt="${title}">
    <div class="card-body">
      <h3>${title}</h3>
      <p></p>
      <button>View recipe</button>
    </div>`;

  // textContent keeps text typed by users safe
  card.querySelector("p").textContent = text;

  card.querySelector("button").addEventListener("click", function () {
    onOpen(id);
  });
  return card;
}

// Show search results from the API
export function renderResults(meals, ingredient, onOpen) {
  const results = document.querySelector("#results");
  results.innerHTML = "";
  for (const meal of meals) {
    results.append(createCard(meal.idMeal, meal.strMeal, meal.strMealThumb, "Uses " + ingredient, onOpen));
  }
}

// Show saved records from the database
export function renderSaved(records, onOpen) {
  const saved = document.querySelector("#saved");
  saved.innerHTML = "";

  if (records.length === 0) {
    saved.textContent = "No recipes saved yet. Be the first!";
    return;
  }

  for (const r of records) {
    const text = r.note ? `${r.nickname}: ${r.note}` : `Saved by ${r.nickname}`;
    saved.append(createCard(r.meal_id, r.meal_name, r.meal_thumb, text, onOpen));
  }
}

// Show a message on the community board (e.g. if the database is down)
export function showBoardMessage(message) {
  document.querySelector("#saved").textContent = message;
}

// Fill the pop-up with the full recipe
export function renderDetails(meal, ingredients) {
  let list = "";
  for (const item of ingredients) {
    list += `<li>${item}</li>`;
  }

  document.querySelector("#recipe-details").innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <h2>${meal.strMeal}</h2>
    <p>${meal.strCategory} | ${meal.strArea}</p>
    <h3>Ingredients</h3>
    <ul>${list}</ul>
    <h3>Method</h3>
    <p class="method">${meal.strInstructions}</p>`;
}
