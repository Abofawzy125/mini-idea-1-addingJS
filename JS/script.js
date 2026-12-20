//------- 7 recipes
var recipes = [
  {
    name: "Caprese Sandwich",
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    image: "./Images/photo-1509722747041-616f39b57569.avif",
    rating: "4.5",
    reviews: "(189 reviews)",
    prepTime: 10,
    cookTime: 5,
    servings: "2 people",
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
  {
    name: "Chicken Tikka Masala",
    description:
      "Rich and creamy Indian curry with tender spiced chicken pieces",
    image: "./Images/photo-1565557623262-b51c2513a641.avif",
    rating: "4.9",
    reviews: "(412 reviews)",
    prepTime: 25,
    cookTime: 35,
    servings: "4 people",
    difficulty: "Medium",
    category: "Indian",
    ingredients: [
      "600g boneless chicken breast, cubed",
      "1 cup plain Greek yogurt",
      "2 tablespoons garam masala",
      "1 can crushed tomatoes",
      "1 cup heavy cream",
      "1 large onion, finely chopped",
      "4 cloves garlic, minced",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in yogurt and half the spices for at least 20 minutes.",
      "Sear marinated chicken in a hot pan until lightly charred, then set aside.",
      "Sauté onions, garlic, and remaining spices in the same pan until fragrant.",
      "Pour in crushed tomatoes and simmer for 15 minutes until thickened.",
      "Stir in heavy cream and return chicken to the sauce. Simmer 10 more minutes.",
      "Garnish with fresh cilantro and serve hot with basmati rice or naan.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "38g",
      carbs: "24g",
      fat: "32g",
      fiber: "4g",
      sodium: "720mg",
    },
    tips: [
      "Marinate overnight for even deeper flavor",
      "Toast your spices dry for 30 seconds before adding liquid",
      "Serve with warm garlic naan to scoop up the creamy sauce",
    ],
  },
  {
    name: "Classic Beef Burger",
    description:
      "Juicy grilled beef patty with melted cheddar, crisp lettuce, and house sauce",
    image: "./Images/photo-1568901346375-23c9450c58cd.avif",
    rating: "4.8",
    reviews: "(320 reviews)",
    prepTime: 15,
    cookTime: 12,
    servings: "2 people",
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "400g ground beef (80/20 blend)",
      "2 brioche burger buns",
      "2 slices cheddar cheese",
      "Crisp lettuce leaves",
      "4 tomato slices",
      "Red onion rings",
      "Salt and freshly cracked black pepper",
    ],
    instructions: [
      "Divide ground beef into 2 equal patties and gently flatten slightly wider than the bun.",
      "Season both sides generously with salt and pepper right before cooking.",
      "Grill or pan-sear over high heat for 3-4 minutes per side.",
      "Place cheddar cheese on top during the last minute and cover to melt.",
      "Toast brioche buns lightly and assemble with lettuce, tomato, patty, and onion.",
    ],
    nutrition: {
      calories: "690 kcal",
      protein: "36g",
      carbs: "42g",
      fat: "40g",
      fiber: "3g",
      sodium: "840mg",
    },
    tips: [
      "Don't press down on the patty while cooking or you'll lose the juices",
      "Let the patties rest for 3 minutes before serving",
    ],
  },
  {
    name: "Crispy Samosa Platter",
    description:
      "Golden pastry triangles stuffed with spiced potatoes, peas, and herbs",
    image: "./Images/photo-1601050690597-df0568f70950.avif",
    rating: "4.7",
    reviews: "(276 reviews)",
    prepTime: 30,
    cookTime: 20,
    servings: "4 people",
    difficulty: "Medium",
    category: "Snacks",
    ingredients: [
      "2 cups all-purpose flour",
      "3 large potatoes, boiled and mashed",
      "1 cup green peas",
      "1 teaspoon cumin seeds",
      "1 teaspoon turmeric & chili powder",
      "Oil for frying",
      "Mint chutney for dipping",
    ],
    instructions: [
      "Sauté cumin seeds, peas, and spices in a pan, then mix in mashed potatoes.",
      "Prepare a firm dough using flour, a pinch of salt, oil, and water.",
      "Roll dough into thin circles, cut in half, and shape into cones.",
      "Stuff cones with potato filling and seal the edges tightly with water.",
      "Deep fry over medium heat until golden brown and crispy.",
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "9g",
      carbs: "58g",
      fat: "16g",
      fiber: "5g",
      sodium: "490mg",
    },
    tips: [
      "Fry on medium-low heat so the pastry gets blistered and crispy",
      "Serve immediately with tangy tamarind or mint chutney",
    ],
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description:
      "Vibrant healthy bowl with quinoa, avocado, cucumber, and cherry tomatoes",
    image: "./Images/photo-1546069901-eacef0df6022.avif",
    rating: "4.6",
    reviews: "(154 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: "2 people",
    difficulty: "Easy",
    category: "Healthy",
    ingredients: [
      "1 cup cooked quinoa",
      "1 ripe avocado, sliced",
      "1 cup cherry tomatoes, halved",
      "1 cucumber, diced",
      "100g feta cheese, crumbled",
      "2 tablespoons extra virgin olive oil",
      "Fresh lemon juice",
    ],
    instructions: [
      "Cook quinoa according to package instructions and let cool slightly.",
      "Arrange quinoa at the base of two serving bowls.",
      "Top with sliced avocado, cherry tomatoes, cucumber, and crumbled feta.",
      "Whisk olive oil, lemon juice, salt, and pepper, then drizzle over the bowl.",
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "14g",
      carbs: "44g",
      fat: "23g",
      fiber: "9g",
      sodium: "410mg",
    },
    tips: [
      "Add grilled chicken or chickpeas for an extra protein boost",
      "Use fresh lemon zest to brighten the whole dish",
    ],
  },
  {
    name: "Street Style Tacos",
    description:
      "Flavorful corn tortillas loaded with seasoned meat, cilantro, and fresh lime",
    image: "./Images/photo-1565299585323-38d6b0865b47.avif",
    rating: "4.8",
    reviews: "(298 reviews)",
    prepTime: 15,
    cookTime: 15,
    servings: "3 people",
    difficulty: "Easy",
    category: "Mexican",
    ingredients: [
      "6 small corn tortillas",
      "450g beef or chicken, diced",
      "1 tablespoon taco seasoning",
      "1/2 cup diced white onion",
      "Fresh cilantro leaves",
      "2 limes, cut into wedges",
      "Salsa verde",
    ],
    instructions: [
      "Cook diced meat with taco seasoning over high heat until browned.",
      "Warm corn tortillas on a dry skillet for 30 seconds each side.",
      "Fill tortillas with seasoned meat and top with onion and cilantro.",
      "Finish with salsa verde and a fresh squeeze of lime juice.",
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "28g",
      carbs: "39g",
      fat: "21g",
      fiber: "5g",
      sodium: "630mg",
    },
    tips: [
      "Double up the corn tortillas just like street vendors do",
      "Char the tortillas lightly on an open flame for smoky flavor",
    ],
  },
  {
    name: "Herb-Crusted Steak",
    description:
      "Pan-seared ribeye steak basted in garlic butter and fresh rosemary",
    image: "./Images/photo-1529692236671-f1f6cf9683ba.avif",
    rating: "4.9",
    reviews: "(384 reviews)",
    prepTime: 10,
    cookTime: 12,
    servings: "2 people",
    difficulty: "Medium",
    category: "Dinner",
    ingredients: [
      "2 ribeye steaks",
      "3 tablespoons unsalted butter",
      "3 cloves garlic, crushed",
      "2 sprigs fresh rosemary",
      "Coarse sea salt and black pepper",
      "1 tablespoon olive oil",
    ],
    instructions: [
      "Pat steaks dry and season generously with salt and black pepper.",
      "Heat olive oil in a cast-iron skillet until smoking hot.",
      "Sear steaks 3-4 minutes per side for medium-rare.",
      "Lower heat, add butter, garlic, and rosemary, and baste steaks continuously.",
      "Rest steaks for 5-8 minutes before slicing.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "46g",
      carbs: "2g",
      fat: "48g",
      fiber: "0g",
      sodium: "520mg",
    },
    tips: [
      "Bring steak to room temperature 20 minutes before cooking",
      "Never skip resting the steak so the juices redistribute evenly",
    ],
  },
];

var currentIndex = 0;

//------- DOM
//left
var recipeImage = document.getElementById("recipe-image");
var recipeRating = document.getElementById("recipe-rating");
var recipeReviews = document.getElementById("recipe-reviews");
var recipePrep = document.getElementById("recipe-prep");
var recipeCook = document.getElementById("recipe-cook");
var recipeServings = document.getElementById("recipe-servings");
//right
var recipeDifficulty = document.getElementById("recipe-difficulty");
var recipeCategory = document.getElementById("recipe-category");
var recipeName = document.getElementById("recipe-name");
var recipeDesc = document.getElementById("recipe-desc");
//alert
var extendedWarning = document.getElementById("extended-time-warning");
//tabs
var ingredientsList = document.getElementById("ingredients-list");
var instructionsList = document.getElementById("instructions-list");
var nutritionGrid = document.getElementById("nutrition-grid");
var tipsList = document.getElementById("tips-list");
//button
var tryAnotherBtn = document.getElementById("try-another-btn");

//------- Function
function displayRecipe(index) {
  var recipe = recipes[index];

  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.name;
  recipeRating.textContent = recipe.rating;
  recipeReviews.textContent = recipe.reviews;
  recipePrep.textContent = recipe.prepTime + " min";
  recipeCook.textContent = recipe.cookTime + " min";
  recipeServings.textContent = recipe.servings;
  recipeName.textContent = recipe.name;
  recipeDesc.textContent = recipe.description;
  recipeCategory.textContent = recipe.category;

  // badge
  recipeDifficulty.textContent = recipe.difficulty;
  if (recipe.difficulty === "Easy") {
    recipeDifficulty.className =
      "badge rounded-pill px-3 py-2 fw-semibold badge-easy";
  } else {
    recipeDifficulty.className =
      "badge rounded-pill px-3 py-2 fw-semibold badge-medium";
  }

  // alert
  var totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > 45) {
    extendedWarning.classList.remove("d-none");
    extendedWarning.classList.add("d-flex");
  } else {
    extendedWarning.classList.add("d-none");
    extendedWarning.classList.remove("d-flex");
  }

  // Ingredients
  var ingredientsAll = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsAll +=
      '<li class="d-flex align-items-center gap-3">' +
      '<span class="ingredient-num rounded-circle d-inline-flex align-items-center justify-content-center">' +
      (i + 1) +
      "</span>" +
      '<span class="text-dark">' +
      recipe.ingredients[i] +
      "</span>" +
      "</li>";
  }
  ingredientsList.innerHTML = ingredientsAll;

  // Instructions
  var instructionsAll = "";
  for (var j = 0; j < recipe.instructions.length; j++) {
    instructionsAll +=
      '<div class="d-flex align-items-start gap-3">' +
      '<span class="instruction-num rounded-3 d-inline-flex align-items-center justify-content-center">' +
      (j + 1) +
      "</span>" +
      '<p class="mb-0 pt-2 text-dark">' +
      recipe.instructions[j] +
      "</p>" +
      "</div>";
  }
  instructionsList.innerHTML = instructionsAll;

  // Nutrition
  var nutritionItems = [
    {
      label: "Calories",
      value: recipe.nutrition.calories,
      icon: "fa-fire",
      bg: "#ffedd5",
      color: "#ea580c",
    },
    {
      label: "Protein",
      value: recipe.nutrition.protein,
      icon: "fa-dumbbell",
      bg: "#dbeafe",
      color: "#2563eb",
    },
    {
      label: "Carbohydrates",
      value: recipe.nutrition.carbs,
      icon: "fa-wheat-awn",
      bg: "#fef9c3",
      color: "#ca8a04",
    },
    {
      label: "Fat",
      value: recipe.nutrition.fat,
      icon: "fa-droplet",
      bg: "#fee2e2",
      color: "#dc2626",
    },
    {
      label: "Fiber",
      value: recipe.nutrition.fiber,
      icon: "fa-seedling",
      bg: "#dcfce7",
      color: "#16a34a",
    },
    {
      label: "Sodium",
      value: recipe.nutrition.sodium,
      icon: "fa-cube",
      bg: "#fce7f3",
      color: "#db2777",
    },
  ];

  var nutritionAll = "";
  for (var k = 0; k < nutritionItems.length; k++) {
    var item = nutritionItems[k];
    nutritionAll +=
      '<div class="col-12 col-sm-6">' +
      '<div class="nutrition-item rounded-3 p-3 d-flex align-items-center justify-content-between">' +
      '<div class="d-flex align-items-center gap-3">' +
      '<div class="nutrition-icon d-flex align-items-center justify-content-center" style="background-color: ' +
      item.bg +
      "; color: " +
      item.color +
      ';">' +
      '<i class="fa-solid ' +
      item.icon +
      '"></i>' +
      "</div>" +
      '<span class="fw-medium text-secondary">' +
      item.label +
      "</span>" +
      "</div>" +
      '<span class="fw-bold text-dark fs-5">' +
      item.value +
      "</span>" +
      "</div>" +
      "</div>";
  }
  nutritionGrid.innerHTML = nutritionAll;

  // Chef's Tips
  var tipsAll = "";
  for (var t = 0; t < recipe.tips.length; t++) {
    tipsAll +=
      '<div class="tip-card rounded-3 p-3 d-flex align-items-center gap-3">' +
      '<i class="fa-solid fa-circle-check text-warning fs-5"></i>' +
      '<p class="mb-0 text-dark">' +
      recipe.tips[t] +
      "</p>" +
      "</div>";
  }
  tipsList.innerHTML = tipsAll;
}

//------- button
function getRandomRecipe() {
  var newIndex = Math.floor(Math.random() * recipes.length);

  if (newIndex === currentIndex && recipes.length > 1) {
    newIndex = (newIndex + 1) % recipes.length;
  }

  currentIndex = newIndex;
  displayRecipe(currentIndex);
}

//-------- first Show => def recipe
displayRecipe(currentIndex);
