// ===== START: STATE & DOM ELEMENTS =====
let currentIndex = -1;
let currentTab = "ingredients";

const tabButtons = document.querySelectorAll(".tab-btn");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const anotherBtn = document.getElementById("anotherBtn");
// ===== END: STATE & DOM ELEMENTS =====

// ===== START: HELPER FUNCTIONS =====
function getRandomIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === currentIndex);
  return index;
}

function setText(id, value) {
  document.getElementById(id).textContent = value;
}
// ===== END: HELPER FUNCTIONS =====

// ===== START: RENDER FUNCTIONS =====
function createIngredients(items) {
  let html = "";
  for (let i = 0; i < items.length; i++) {
    html += `
      <div class="d-flex align-items-center gap-3 mb-3">
        <span class="number d-flex justify-content-center align-items-center rounded-circle flex-shrink-0">${i + 1}</span>
        <span>${items[i]}</span>
      </div>`;
  }
  return `<div class="tab-box p-4">${html}</div>`;
}

function createInstructions(steps) {
  let html = "";
  for (let i = 0; i < steps.length; i++) {
    html += `
      <div class="step d-flex gap-3">
        <span class="step-number d-flex justify-content-center align-items-center flex-shrink-0">${i + 1}</span>
        <p class="mb-0 pt-2">${steps[i]}</p>
      </div>`;
  }
  return html;
}

function createNutritionCard(label, value, icon, color) {
  if (value === undefined) return "";

  return `
    <div class="col-md-6">
      <div class="nutrition-card d-flex align-items-center gap-3">
        <span class="nutrition-icon d-flex justify-content-center align-items-center flex-shrink-0 ${color}"><i class="fa-solid ${icon}"></i></span>
        <span>${label}</span>
        <strong class="ms-auto">${value}</strong>
      </div>
    </div>`;
}

function createNutrition(n) {
  let html = createNutritionCard("Calories", n.calories + " kcal", "fa-fire", "orange");
  html += createNutritionCard("Protein", n.protein + "g", "fa-dumbbell", "blue");
  html += createNutritionCard("Carbohydrates", n.carbs + "g", "fa-wheat-awn", "yellow");
  html += createNutritionCard("Fat", n.fat + "g", "fa-droplet", "red");
  if (n.fiber !== undefined) html += createNutritionCard("Fiber", n.fiber + "g", "fa-seedling", "green");
  if (n.sodium !== undefined) html += createNutritionCard("Sodium", n.sodium + "mg", "fa-cube", "pink");
  return `<div class="row g-3">${html}</div>`;
}

function createTips(tips) {
  let html = "";
  for (let i = 0; i < tips.length; i++) {
    html += `
      <div class="tip d-flex align-items-center gap-3">
        <i class="fa-solid fa-circle-check"></i>
        <span>${tips[i]}</span>
      </div>`;
  }
  return html;
}

function displayTab(meal) {
  let html = "";
  if (currentTab === "ingredients") html = createIngredients(meal.ingredients);
  else if (currentTab === "instructions") html = createInstructions(meal.instructions);
  else if (currentTab === "nutrition") html = createNutrition(meal.nutrition);
  else html = createTips(meal.tips);

  document.getElementById("tabContent").innerHTML = html;
}

function displayMeal(meal) {
  const image = document.getElementById("mealImage");
  image.src = meal.image;
  image.alt = meal.name;

  setText("mealName", meal.name);
  setText("mealDescription", meal.description);
  setText("difficulty", meal.difficulty);
  setText("cuisine", meal.cuisine);
  setText("mealRating", meal.rating);
  setText("mealReviews", meal.reviews);
  setText("prepTime", meal.prepTime);
  setText("cookTime", meal.cookTime);
  setText("servings", meal.servings);

  const isLong = meal.prepTime + meal.cookTime > 45;
  document.getElementById("timeWarning").classList.toggle("d-none", !isLong);

  displayTab(meal);
}

function showRandomMeal() {
  currentIndex = getRandomIndex();
  displayMeal(meals[currentIndex]);
}
// ===== END: RENDER FUNCTIONS =====

// ===== START: EVENT LISTENERS =====
for (let i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    for (let j = 0; j < tabButtons.length; j++) {
      tabButtons[j].classList.remove("active");
    }
    tabButtons[i].classList.add("active");
    currentTab = tabButtons[i].dataset.tab;
    displayTab(meals[currentIndex]);
  });
}

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", function () {
    const isHidden = mobileMenu.classList.toggle("d-none");
    const icon = mobileMenuBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-bars", isHidden);
      icon.classList.toggle("fa-xmark", !isHidden);
    }
  });
}

anotherBtn.addEventListener("click", showRandomMeal);
// ===== END: EVENT LISTENERS =====

// ===== START: INITIALIZATION =====
showRandomMeal();
// ===== END: INITIALIZATION =====