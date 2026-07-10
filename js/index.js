var recipe = [
    {
        name: "Creamy Spaghetti Carbonara",
        description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
        img: "images/recipe1.avif",
        prepTime: "15 min",
        cookTime: "20 min",
        totalTime: 35,
        servings: "4 people",
        difficulty: "Easy",
        category: "Italian",
        ratingsAverage: 4.8,
        ratingsQuantity: "(234 reviews)",
        ingredients: ["400g spaghetti pasta", "200g pancetta or guanciale, diced", "4 large eggs", "100g Pecorino Romano cheese, grated", "50g Parmesan cheese, grated", "Freshly ground black pepper", "Salt for pasta water"],
        instructions: ["Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.", "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.", "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.", "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.", "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.", "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"],
        nutrition: {
            calories: "520 kcal",
            protein: "28g",
            carbs: "62g",
            fat: "18g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use room temperature eggs for a smoother sauce consistency", "Work quickly when mixing eggs with hot pasta to avoid scrambling", "Reserve extra pasta water - it's the secret to perfect creaminess", "Freshly grated cheese makes all the difference in flavor", "Never add cream - authentic carbonara is made with eggs only"]
    },
    {
        name: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        img: "images/recipe2.avif",
        prepTime: "15 min",
        cookTime: "20 min",
        totalTime: 35,
        servings: "4 people",
        difficulty: "Easy",
        category: "American",
        ratingsAverage: 4.6,
        ratingsQuantity: "(421 reviews)",
        ingredients: ["500g ground beef (80/20)", "4 burger buns", "4 slices cheddar cheese", "Lettuce leaves", "Tomato slices", "Red onion, sliced", "Pickles", "Burger sauce or condiments"],
        instructions: ["Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.", "Season patties generously with salt and pepper on both sides.", "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.", "Add cheese slices in the last minute of cooking and cover to melt.", "Toast burger buns lightly on the grill or in a pan.", "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."],
        nutrition: {
            calories: "650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips: ["Don't press down on burgers while cooking - keeps them juicy", "Make indent in center to prevent burger from puffing up", "Let patties rest for 2-3 minutes before serving", "Toast buns for better texture and flavor"]
    },
    {
        name: "Chicken Tikka Masala",
        description: "Rich and creamy Indian curry with tender chicken pieces",
        img: "images/recipe3.avif",
        prepTime: "20 min",
        cookTime: "30 min",
        totalTime: 50,
        servings: "4 people",
        difficulty: "Intermediate",
        category: "Asian",
        ratingsAverage: 4.7,
        ratingsQuantity: "(389 reviews)",
        ingredients: ["600g chicken breast, cubed", "1 cup plain yogurt", "2 tablespoons tikka masala paste", "400ml coconut cream", "1 onion, diced", "4 cloves garlic, minced", "2 tablespoons ginger, grated", "400g canned tomatoes", "Fresh cilantro for garnish"],
        instructions: ["Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.", "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.", "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.", "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.", "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.", "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."],
        nutrition: {
            calories: "450 kcal",
            protein: "38g",
            carbs: "24g",
            fat: "22g",
            fiber: "4g",
            sodium: "760mg"
        },
        tips: ["Marinate chicken overnight for deeper flavor", "Use full-fat coconut cream for richest sauce", "Adjust spice level by varying the tikka paste amount", "Serve with naan bread and basmati rice"]
    },
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        img: "images/recipe4.avif",
        prepTime: "90 min",
        cookTime: "12 min",
        totalTime: 112,
        servings: "2 people",
        difficulty: "Intermediate",
        category: "Italian",
        ratingsAverage: 4.9,
        ratingsQuantity: "(512 reviews)",
        ingredients: ["300g pizza dough", "200g crushed tomatoes", "250g fresh mozzarella", "Fresh basil leaves", "2 tablespoons olive oil", "2 cloves garlic, minced", "Salt and pepper to taste", "Parmesan cheese for topping"],
        instructions: ["Let pizza dough come to room temperature and rest for 1 hour.", "Preheat oven to maximum temperature (usually 250°C/480°F).", "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.", "Roll out dough on a floured surface to desired thickness.", "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.", "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."],
        nutrition: {
            calories: "580 kcal",
            protein: "24g",
            carbs: "68g",
            fat: "22g",
            fiber: "4g",
            sodium: "920mg"
        },
        tips: ["Use a pizza stone for crispier crust", "Don't overload with toppings - less is more", "Add basil after baking to keep it fresh", "Let dough rest properly for best texture"]
    },
    {
        name: "Caesar Salad",
        description: "Classic salad with crispy romaine and creamy dressing",
        img: "images/recipe5.avif",
        prepTime: "15 min",
        cookTime: "0 min",
        totalTime: 15,
        servings: "2 people",
        difficulty: "Easy",
        category: "Mediterranean",
        ratingsAverage: 4.4,
        ratingsQuantity: "(198 reviews)",
        ingredients: ["1 large romaine lettuce", "1/2 cup Caesar dressing", "1/2 cup parmesan cheese, shaved", "1 cup croutons", "2 anchovy fillets (optional)", "Lemon wedges", "Black pepper"],
        instructions: ["Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.", "Place lettuce in a large salad bowl.", "Add Caesar dressing and toss until evenly coated.", "Add croutons and half the parmesan cheese. Toss gently.", "Top with remaining parmesan shavings and anchovies if using.", "Serve immediately with lemon wedges and fresh black pepper."],
        nutrition: {
            calories: "320 kcal",
            protein: "12g",
            carbs: "18g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use cold, crisp lettuce for best texture", "Make homemade croutons for better flavor", "Add grilled chicken for a complete meal", "Don't dress salad until ready to serve"]
    },
    {
        name: "Lasagna Bolognese",
        description: "Layered Italian pasta with rich meat sauce and béchamel",
        img: "images/recipe6.avif",
        prepTime: "30 min",
        cookTime: "90 min",
        totalTime: 120,
        servings: "4 people",
        difficulty: "Intermediate",
        category: "Italian",
        ratingsAverage: 4.9,
        ratingsQuantity: "(478 reviews)",
        ingredients: ["12 lasagna sheets", "500g ground beef", "400g canned tomatoes", "1 onion, diced", "2 carrots, diced", "500ml béchamel sauce", "200g mozzarella, grated", "100g parmesan cheese", "Fresh basil"],
        instructions: ["Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.", "Cook lasagna sheets according to package directions. Drain and set aside.", "Preheat oven to 180°C (350°F).", "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.", "Top final layer with béchamel, mozzarella, and parmesan cheese.", "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."],
        nutrition: {
            calories: "680 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "28g",
            fiber: "6g",
            sodium: "920mg"
        },
        tips: ["Make bolognese sauce a day ahead for better flavor", "Don't skip the resting time after baking", "Use fresh pasta sheets for best texture", "Freeze leftovers in individual portions"]
    },
    {
        name: "Shrimp Scampi",
        description: "Garlicky shrimp in white wine butter sauce",
        img: "images/recipe7.avif",
        prepTime: "10 min",
        cookTime: "15 min",
        totalTime: 25,
        servings: "2 people",
        difficulty: "Easy",
        category: "Seafood",
        ratingsAverage: 4.8,
        ratingsQuantity: "(356 reviews)",
        ingredients: ["400g large shrimp, peeled", "300g linguine pasta", "6 cloves garlic, minced", "1/2 cup white wine", "4 tablespoons butter", "2 tablespoons olive oil", "Fresh parsley, chopped", "Lemon juice and zest", "Red pepper flakes"],
        instructions: ["Cook linguine according to package directions. Reserve 1 cup pasta water.", "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.", "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.", "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.", "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.", "Garnish with parsley, lemon zest, and serve immediately."],
        nutrition: {
            calories: "520 kcal",
            protein: "36g",
            carbs: "54g",
            fat: "18g",
            fiber: "3g",
            sodium: "620mg"
        },
        tips: ["Don't overcook shrimp - they cook very quickly", "Use good quality white wine for best flavor", "Toss pasta in sauce for maximum flavor absorption", "Add extra lemon for bright, fresh taste"]
    },
    {
        name: "Caprese Sandwich",
        description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
        img: "images/recipe8.avif",
        prepTime: "10 min",
        cookTime: "5 min",
        totalTime: 15,
        servings: "2 people",
        difficulty: "Easy",
        category: "Italian",
        ratingsAverage: 4.5,
        ratingsQuantity: "(189 reviews)",
        ingredients: ["1 ciabatta bread", "200g fresh mozzarella, sliced", "2 large tomatoes, sliced", "Fresh basil leaves", "3 tablespoons pesto", "2 tablespoons balsamic glaze", "Olive oil", "Salt and pepper"],
        instructions: ["Slice ciabatta bread in half horizontally.", "Toast bread lightly until just crispy.", "Spread pesto on both sides of bread.", "Layer mozzarella slices, tomato slices, and fresh basil leaves.", "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.", "Close sandwich, cut in half, and serve immediately."],
        nutrition: {
            calories: "480 kcal",
            protein: "22g",
            carbs: "48g",
            fat: "22g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips: ["Use ripe, in-season tomatoes for best flavor", "Buffalo mozzarella is traditional but harder to slice", "Toast bread lightly - not too crispy", "Add prosciutto or salami for a heartier sandwich"]
    },
    {
        name: "Chocolate Lava Cake",
        description: "Rich chocolate dessert with a soft melted center and a delicious cocoa flavor",
        img: "images/recipe9.jpg",
        prepTime: "15 min",
        cookTime: "12 min",
        totalTime: 27,
        servings: "4 people",
        difficulty: "Medium",
        category: "Dessert",
        ratingsAverage: 4.9,
        ratingsQuantity: "(421 reviews)",
        ingredients: ["200g dark chocolate", "120g butter", "3 large eggs", "100g sugar", "60g flour", "1 teaspoon vanilla extract", "Pinch of salt", "Powdered sugar for decoration"],
        instructions: ["Melt chocolate and butter together until smooth.", "Whisk eggs, sugar, and vanilla extract in a bowl.", "Combine chocolate mixture with the egg mixture.", "Add flour and salt, then mix gently.", "Pour batter into greased baking molds.", "Bake until the edges are firm and the center is soft."],
        nutrition: {
            calories: "450 kcal",
            protein: "7g",
            carbs: "52g",
            fat: "26g",
            fiber: "3g",
            sodium: "180mg"
        },
        tips: ["Use high-quality chocolate for a richer taste", "Do not overbake to keep the center melted", "Serve warm with vanilla ice cream", "Grease the molds well for easy removal"
        ]
    },
    {
        name: "Chicken Alfredo Pasta",
        description: "Creamy Italian pasta with tender chicken, parmesan cheese, and a rich garlic sauce",
        img: "images/recipe10.webp",
        prepTime: "15 min",
        cookTime: "25 min",
        totalTime: 40,
        servings: "4 people",
        difficulty: "Medium",
        category: "Italian",
        ratingsAverage: 4.8,
        ratingsQuantity: "(356 reviews)",
        ingredients: ["300g fettuccine pasta", "250g chicken breast, sliced", "200ml heavy cream", "100g parmesan cheese, grated", "2 cloves garlic, minced", "2 tablespoons butter", "1 tablespoon olive oil", "Salt and black pepper", "Fresh parsley"],
        instructions: ["Cook pasta according to package instructions.", "Season chicken and cook until golden.", "Sauté garlic in butter until fragrant.", "Add cream and parmesan cheese to make the sauce.", "Mix pasta and chicken with the sauce.", "Garnish with parsley and serve warm."],
        nutrition: {
            calories: "720 kcal",
            protein: "38g",
            carbs: "65g",
            fat: "35g",
            fiber: "4g",
            sodium: "820mg"
        },
        tips: ["Use freshly grated parmesan for a smoother sauce", "Do not overcook the chicken to keep it tender", "Reserve pasta water to adjust sauce consistency", "Serve immediately for the best texture"]
    },
    {
        name: "Tiramisu",
        description: "Classic Italian dessert made with coffee-soaked biscuits, mascarpone cream, and cocoa powder",
        img: "images/recipe11.jpg",
        prepTime: "25 min",
        cookTime: "0 min",
        totalTime: 25,
        servings: "6 people",
        difficulty: "Medium",
        category: "Dessert",
        ratingsAverage: 4.9,
        ratingsQuantity: "(512 reviews)",
        ingredients: [
            "250g mascarpone cheese",
            "3 large eggs",
            "100g sugar",
            "200ml strong coffee",
            "200g ladyfinger biscuits",
            "2 tablespoons cocoa powder",
            "1 teaspoon vanilla extract",
            "Dark chocolate shavings"
        ],
        instructions: [
            "Prepare strong coffee and let it cool.",
            "Whisk egg yolks with sugar until creamy.",
            "Mix mascarpone cheese with the egg mixture.",
            "Dip ladyfinger biscuits in coffee briefly.",
            "Layer biscuits and mascarpone cream in a dish.",
            "Dust with cocoa powder and chill before serving."
        ],
        nutrition: {
            calories: "420 kcal",
            protein: "8g",
            carbs: "45g",
            fat: "24g",
            fiber: "2g",
            sodium: "180mg"
        },
        tips: [
            "Use good quality coffee for a stronger flavor",
            "Do not soak biscuits too long to avoid sogginess",
            "Let tiramisu chill for several hours before serving",
            "Use unsweetened cocoa powder for balance"
        ]
    },
    {
        name: "Pancakes with Fresh Berries",
        description: "Fluffy homemade pancakes topped with fresh berries and maple syrup",
        img: "images/recipe12.webp",
        prepTime: "10 min",
        cookTime: "15 min",
        totalTime: 25,
        servings: "4 people",
        difficulty: "Easy",
        category: "Breakfast",
        ratingsAverage: 4.8,
        ratingsQuantity: "(340 reviews)",
        ingredients: [
            "200g all-purpose flour",
            "2 tablespoons sugar",
            "2 teaspoons baking powder",
            "250ml milk",
            "1 large egg",
            "2 tablespoons melted butter",
            "1 teaspoon vanilla extract",
            "Fresh strawberries",
            "Blueberries",
            "Maple syrup"
        ],
        instructions: [
            "Mix flour, sugar, and baking powder in a bowl.",
            "Add milk, egg, melted butter, and vanilla extract.",
            "Whisk until the batter is smooth.",
            "Cook pancakes on a hot pan until golden.",
            "Stack pancakes and add fresh berries.",
            "Drizzle with maple syrup and serve."
        ],
        nutrition: {
            calories: "430 kcal",
            protein: "12g",
            carbs: "65g",
            fat: "15g",
            fiber: "4g",
            sodium: "420mg"
        },
        tips: [
            "Do not overmix the batter to keep pancakes fluffy",
            "Let the batter rest for a few minutes before cooking",
            "Use fresh berries for better flavor",
            "Serve warm with your favorite toppings"
        ]
    },
    {
        name: "Chicken Biryani",
        description: "Aromatic Indian rice dish with spiced chicken, herbs, and fragrant basmati rice",
        img: "images/recipe13.jpg",
        prepTime: "45 min",
        cookTime: "50 min",
        totalTime: 95,
        servings: "6 people",
        difficulty: "Hard",
        category: "Indian",
        ratingsAverage: 4.7,
        ratingsQuantity: "(390 reviews)",
        ingredients: [
            "1kg chicken pieces",
            "500g basmati rice",
            "200g yogurt",
            "3 onions, sliced",
            "4 tomatoes, chopped",
            "2 tablespoons biryani spices",
            "Fresh coriander",
            "Fresh mint leaves",
            "Saffron strands",
            "Salt and pepper"
        ],
        instructions: [
            "Marinate chicken with yogurt and spices.",
            "Cook onions until golden brown.",
            "Prepare spiced chicken curry.",
            "Cook basmati rice partially.",
            "Layer rice and chicken together with herbs.",
            "Cook on low heat until flavors combine."
        ],
        nutrition: {
            calories: "680 kcal",
            protein: "42g",
            carbs: "78g",
            fat: "22g",
            fiber: "5g",
            sodium: "870mg"
        },
        tips: [
            "Marinate chicken overnight for deeper flavor",
            "Use good quality basmati rice",
            "Cook on low heat for perfect texture",
            "Do not skip the resting time before serving"
        ]
    },
    {
        name: "French Croissants",
        description: "Classic buttery French croissants with a flaky golden crust and soft layers",
        img: "images/recipe14.jpg",
        prepTime: "45 min",
        cookTime: "25 min",
        totalTime: 210,
        servings: "8 people",
        difficulty: "Hard",
        category: "French",
        ratingsAverage: 4.9,
        ratingsQuantity: "(610 reviews)",
        ingredients: [
            "500g all-purpose flour",
            "250ml cold milk",
            "50g sugar",
            "10g instant yeast",
            "10g salt",
            "250g cold butter",
            "1 egg for egg wash"
        ],
        instructions: [
            "Prepare the dough and let it rest until doubled in size.",
            "Roll the dough and fold with layers of cold butter.",
            "Repeat folding process to create flaky layers.",
            "Shape dough into croissants and let them proof.",
            "Brush with egg wash and bake until golden.",
            "Cool slightly before serving."
        ],
        nutrition: {
            calories: "410 kcal",
            protein: "9g",
            carbs: "45g",
            fat: "22g",
            fiber: "2g",
            sodium: "520mg"
        },
        tips: [
            "Keep butter cold throughout the process",
            "Do not rush the resting times",
            "Use high-quality butter for better flavor",
            "Bake until deeply golden for extra crispiness"
        ]
    },
    {
        name: "Sushi Platter",
        description: "Traditional Japanese sushi assortment with fresh fish, rice, and vegetables",
        img: "images/recipe15.webp",
        prepTime: "60 min",
        cookTime: "30 min",
        totalTime: 90,
        servings: "4 people",
        difficulty: "Hard",
        category: "Japanese",
        ratingsAverage: 4.8,
        ratingsQuantity: "(475 reviews)",
        ingredients: [
            "500g sushi rice",
            "400g fresh salmon",
            "200g tuna slices",
            "4 sheets nori seaweed",
            "1 cucumber, sliced",
            "1 avocado",
            "Rice vinegar",
            "Soy sauce",
            "Wasabi"
        ],
        instructions: [
            "Prepare sushi rice and season with rice vinegar.",
            "Slice fish and vegetables into thin pieces.",
            "Place rice and fillings on nori sheets.",
            "Roll sushi tightly using a bamboo mat.",
            "Cut rolls into even pieces.",
            "Serve with soy sauce and wasabi."
        ],
        nutrition: {
            calories: "560 kcal",
            protein: "35g",
            carbs: "72g",
            fat: "16g",
            fiber: "5g",
            sodium: "900mg"
        },
        tips: [
            "Use only fresh sushi-grade fish",
            "Keep hands wet when handling sushi rice",
            "Cut rolls with a sharp knife",
            "Serve immediately for the best taste"
        ]
    },
]
function randomRecipe() {
    var index = Math.floor(Math.random() * recipe.length);
    var selectedRecipe = recipe[index];
    document.getElementById("recipeImg").src = selectedRecipe.img;
    document.getElementById("recipeName").innerHTML = selectedRecipe.name;
    document.getElementById("recipeDescription").innerHTML = selectedRecipe.description;
    document.getElementById("recipePrepTime").innerHTML = selectedRecipe.prepTime;
    document.getElementById("recipeCookTime").innerHTML = selectedRecipe.cookTime;
    document.getElementById("recipeServings").innerHTML = selectedRecipe.servings;
    document.getElementById("recipeDifficulty").innerHTML = selectedRecipe.difficulty;
    document.getElementById("recipeCategory").innerHTML = selectedRecipe.category;
    document.getElementById("recipeRatingsAverag").innerHTML = selectedRecipe.ratingsAverage;
    document.getElementById("recipeRatingsQuantity").innerHTML = selectedRecipe.ratingsQuantity;
    var ingredient = ""
    for (var i = 0; i < selectedRecipe.ingredients.length; i++) {
        ingredient += `
            <li class="mb-3 d-flex">
                <div class="rounded-circle me-2 fs-6 fw-bold text-white ingredients-num text-center">
                    ${i + 1}
                </div>
                <span>${selectedRecipe.ingredients[i]}</span>
            </li>
        `
    }
    document.getElementById("recipeIngredient").innerHTML = ingredient;
    var instruction = ""
    for (var i = 0; i < selectedRecipe.instructions.length; i++) {
        instruction += `
        <div class="d-flex mb-4 ">
            <div class="badge rounded-4 text-white me-3 fs-5 fw-bold d-flex align-items-center justify-content-center" style="background-color: var(--primary-color);"> 
                ${i + 1}
            </div>
            <p class="fs-6">${selectedRecipe.instructions[i]}</p>
                                            
        </div>
        `
    }
    document.getElementById("recipeInstruction").innerHTML = instruction;
    document.getElementById("calories").innerHTML = selectedRecipe.nutrition.calories;
    document.getElementById("protein").innerHTML = selectedRecipe.nutrition.protein;
    document.getElementById("carbs").innerHTML = selectedRecipe.nutrition.carbs;
    document.getElementById("fat").innerHTML = selectedRecipe.nutrition.fat;
    document.getElementById("fiber").innerHTML = selectedRecipe.nutrition.fiber;
    document.getElementById("sodium").innerHTML = selectedRecipe.nutrition.sodium;
    var tip = "";
    for (var i = 0; i < selectedRecipe.tips.length; i++) {
        tip += `
        <div class="p-3 mb-3 border-start d-flex border-4 rounded-3 tips">
            <i class="fa-solid fa-circle-check fs-5 me-2" style="color: rgb(225, 113, 0);"></i>
            <p>${selectedRecipe.tips[i]}</p>
        </div>
        `
    }
    document.getElementById("recipeTips").innerHTML = tip;
    var warning = "";
    if (selectedRecipe.totalTime > 45) {
        warning = `
        <div class="rounded-3 border-5 border-start p-3 mb-4 warning d-flex align-items-center">
                <i class="fa-solid fa-triangle-exclamation fs-4 me-2" style="color: rgb(251, 44, 54);"></i>
                <div>
                    <span class="fw-semibold">Extended Preparation Time</span>
                    <p>This recipe requires more than 45 minutes to prepare. Plan
                                    accordingly!</p>
                </div>
        </div>
    `;
    }
    document.getElementById("recipeWarning").innerHTML = warning;
}


randomRecipe();