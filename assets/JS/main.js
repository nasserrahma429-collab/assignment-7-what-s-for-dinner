var recipes = [
  {
    title: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
    rating: 4.5,
    count: 156,
    prepTime: "15 mins",
    cookTime: "35 mins",
    servings: "4 people",
    easyBadge: "Easy",
    cuisineBadge: "Mediterranean",
    extendedPrep: true,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley"
    ],
    instructions: [
      "Rinse quinoa thoroughly and cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives."
    ],
    calories: "480 kcal",
    carbs: "58g",
    fiber: "10g",
    protein: "18g",
    fat: "20g",
    sodium: "540mg",
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    title: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=800",
    rating: 4.4,
    count: 198,
    prepTime: "10 mins",
    cookTime: "0 mins",
    servings: "2 people",
    easyBadge: "Easy",
    cuisineBadge: "Mediterranean",
    extendedPrep: false,
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry the romaine lettuce leaves thoroughly, then tear into bite-sized pieces.",
      "Place lettuce in a large mixing bowl.",
      "Add Caesar dressing and toss gently until leaves are evenly coated.",
      "Top with croutons, shaved parmesan, and freshly cracked black pepper."
    ],
    calories: "340 kcal",
    carbs: "18g",
    fiber: "4g",
    protein: "12g",
    fat: "25g",
    sodium: "620mg",
    tips: [
      "Chill the lettuce and bowl beforehand for extra crunch",
      "Add croutons right before serving so they stay crispy",
      "Use freshly shaved parmesan for better flavor"
    ]
  },
  {
    title: "Creamy Spaghetti Carbonara",
    description: "Rich Roman pasta with eggs, pecorino cheese, and crispy pancetta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800",
    rating: 4.8,
    count: 312,
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: "3 people",
    easyBadge: "Medium",
    cuisineBadge: "Italian",
    extendedPrep: false,
    ingredients: [
      "300g spaghetti",
      "150g pancetta, diced",
      "3 large egg yolks + 1 whole egg",
      "3/4 cup pecorino romano, grated",
      "Black pepper, freshly ground",
      "Salt for pasta water"
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente, reserving half a cup of pasta water.",
      "Crisp the diced pancetta in a skillet over medium heat, then turn off the heat.",
      "Whisk egg yolks, whole egg, grated cheese, and black pepper in a bowl.",
      "Toss hot pasta with pancetta, then stir in the egg mixture off the heat."
    ],
    calories: "590 kcal",
    carbs: "66g",
    fiber: "3g",
    protein: "24g",
    fat: "24g",
    sodium: "710mg",
    tips: [
      "Always mix eggs and cheese off the heat so they do not scramble",
      "Save starchy pasta water to bind the sauce smoothly",
      "Use plenty of freshly ground black pepper"
    ]
  },
  {
    title: "Margherita Pizza",
    description: "Wood-fired style pizza with tomato sauce, fresh mozzarella, and basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    rating: 4.7,
    count: 245,
    prepTime: "20 mins",
    cookTime: "15 mins",
    servings: "4 people",
    easyBadge: "Easy",
    cuisineBadge: "Italian",
    extendedPrep: false,
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup crushed tomatoes",
      "200g fresh mozzarella, sliced",
      "Fresh sweet basil leaves",
      "1 tbsp extra virgin olive oil"
    ],
    instructions: [
      "Preheat oven with a baking sheet inside.",
      "Stretch the dough into a round base on parchment paper.",
      "Spread a thin layer of crushed tomatoes and season lightly with salt.",
      "Arrange fresh mozzarella slices on top and bake until golden.",
      "Finish with fresh basil leaves and olive oil."
    ],
    calories: "510 kcal",
    carbs: "60g",
    fiber: "3g",
    protein: "21g",
    fat: "20g",
    sodium: "680mg",
    tips: [
      "Drain excess moisture from fresh mozzarella so the crust stays crisp",
      "Do not overload with sauce; a thin layer works best",
      "Add basil after baking so it stays vibrant"
    ]
  },
  {
    title: "Chicken Tikka Masala",
    description: "Tender spiced chicken simmered in a velvety tomato cream sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
    rating: 4.9,
    count: 410,
    prepTime: "25 mins",
    cookTime: "30 mins",
    servings: "4 people",
    easyBadge: "Medium",
    cuisineBadge: "Indian",
    extendedPrep: true,
    ingredients: [
      "500g boneless chicken breast, cubed",
      "1/2 cup plain yogurt",
      "1 cup tomato puree",
      "1/2 cup heavy cream",
      "2 tsp garam masala",
      "Garlic and ginger paste"
    ],
    instructions: [
      "Marinate chicken cubes with yogurt, spices, garlic, and ginger.",
      "Sear marinated chicken in a hot pan until browned, then set aside.",
      "Saute onions, garlic, and spices, then stir in tomato puree and simmer.",
      "Add heavy cream and return chicken to simmer for 10 minutes."
    ],
    calories: "540 kcal",
    carbs: "16g",
    fiber: "3g",
    protein: "38g",
    fat: "35g",
    sodium: "650mg",
    tips: [
      "Marinate the chicken longer for deeper flavor and tenderness",
      "Simmer the sauce gently after adding cream",
      "Serve with warm garlic naan"
    ]
  },
  {
    title: "Beef Tacos Al Pastor Style",
    description: "Juicy seasoned beef tacos topped with pineapple, cilantro, and lime",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
    rating: 4.6,
    count: 184,
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: "3 people",
    easyBadge: "Easy",
    cuisineBadge: "Mexican",
    extendedPrep: false,
    ingredients: [
      "6 small corn tortillas",
      "350g thinly sliced beef",
      "1/2 cup pineapple chunks, diced",
      "1/4 cup white onion, chopped",
      "Fresh cilantro & lime wedges"
    ],
    instructions: [
      "Season sliced beef with chili powder, cumin, garlic powder, and salt.",
      "Cook beef over high heat until caramelized and tender.",
      "Warm corn tortillas on a dry skillet until soft.",
      "Fill tortillas with beef, pineapple, onion, and cilantro, then add lime."
    ],
    calories: "430 kcal",
    carbs: "34g",
    fiber: "5g",
    protein: "29g",
    fat: "19g",
    sodium: "490mg",
    tips: [
      "Warm tortillas right before assembling so they do not crack",
      "Sweet pineapple balances smoky spices nicely",
      "Keep lime wedges handy for bright acidity"
    ]
  },
  {
    title: "Grilled Salmon With Asparagus",
    description: "Pan-seared salmon fillet with lemon butter and roasted asparagus",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
    rating: 4.8,
    count: 229,
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: "2 people",
    easyBadge: "Easy",
    cuisineBadge: "Healthy",
    extendedPrep: false,
    ingredients: [
      "2 salmon fillets",
      "1 bunch fresh asparagus, trimmed",
      "1 tbsp butter & 1 tbsp olive oil",
      "Lemon slices & fresh dill",
      "Salt and black pepper"
    ],
    instructions: [
      "Pat salmon dry and season both sides with salt and pepper.",
      "Sear salmon in olive oil for 4 to 5 minutes per side.",
      "Add butter and lemon slices to the pan and baste the salmon.",
      "Roast or pan-sear asparagus until tender and serve with salmon."
    ],
    calories: "460 kcal",
    carbs: "8g",
    fiber: "4g",
    protein: "36g",
    fat: "31g",
    sodium: "390mg",
    tips: [
      "Do not overcook salmon so the center stays moist and flaky",
      "Trim woody ends off asparagus before cooking",
      "Finish with a squeeze of fresh lemon juice"
    ]
  },
  {
    title: "Classic Beef Burger",
    description: "Juicy grilled beef patty with melted cheddar, crisp lettuce, and brioche bun",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    rating: 4.7,
    count: 356,
    prepTime: "15 mins",
    cookTime: "12 mins",
    servings: "2 people",
    easyBadge: "Easy",
    cuisineBadge: "American",
    extendedPrep: false,
    ingredients: [
      "300g ground beef",
      "2 brioche burger buns",
      "2 slices cheddar cheese",
      "Lettuce leaves & tomato slices",
      "Pickles & burger sauce"
    ],
    instructions: [
      "Shape ground beef into two patties and season with salt and pepper.",
      "Sear patties on a hot skillet for 3 to 4 minutes per side.",
      "Place cheddar cheese on each patty during the last minute to melt.",
      "Toast the buns and assemble with sauce, lettuce, tomato, and pickles."
    ],
    calories: "640 kcal",
    carbs: "38g",
    fiber: "2g",
    protein: "34g",
    fat: "38g",
    sodium: "780mg",
    tips: [
      "Press a shallow thumbprint in the center of each patty so it cooks flat",
      "Avoid pressing down on the patty while cooking to keep juices inside",
      "Toast the buns so they hold up to the sauce"
    ]
  },
  {
    title: "Avocado Toast With Poached Egg",
    description: "Crispy sourdough topped with smashed avocado, chili flakes, and poached egg",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
    rating: 4.5,
    count: 142,
    prepTime: "10 mins",
    cookTime: "8 mins",
    servings: "1 person",
    easyBadge: "Easy",
    cuisineBadge: "Breakfast",
    extendedPrep: false,
    ingredients: [
      "2 thick slices sourdough bread",
      "1 ripe avocado",
      "1 large egg",
      "1 tsp lemon juice",
      "Red chili flakes & salt"
    ],
    instructions: [
      "Toast sourdough slices until golden and crisp.",
      "Mash ripe avocado with lemon juice, salt, and chili flakes.",
      "Simmer water gently and poach the egg for about 3 minutes.",
      "Spread avocado on toast and top with the poached egg."
    ],
    calories: "390 kcal",
    carbs: "31g",
    fiber: "9g",
    protein: "14g",
    fat: "24g",
    sodium: "430mg",
    tips: [
      "Use a ripe avocado that yields gently to pressure",
      "Keep poaching water at a gentle simmer",
      "Season the avocado with lemon right away"
    ]
  },
  {
    title: "Vegetable Pad Thai",
    description: "Stir-fried rice noodles with tofu, peanuts, bean sprouts, and tangy sauce",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800",
    rating: 4.6,
    count: 214,
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: "3 people",
    easyBadge: "Medium",
    cuisineBadge: "Thai",
    extendedPrep: false,
    ingredients: [
      "200g flat rice noodles",
      "150g firm tofu, cubed",
      "1 cup bean sprouts",
      "1/3 cup roasted peanuts, crushed",
      "2 green onions, chopped",
      "Soy sauce & lime juice"
    ],
    instructions: [
      "Soak rice noodles in warm water until flexible, then drain.",
      "Pan-fry cubed tofu until golden and crisp.",
      "Add noodles and stir-fry sauce, tossing over high heat.",
      "Mix in bean sprouts and green onions, then top with peanuts and lime."
    ],
    calories: "470 kcal",
    carbs: "62g",
    fiber: "5g",
    protein: "16g",
    fat: "18g",
    sodium: "690mg",
    tips: [
      "Have all sauce ingredients pre-mixed before turning on high heat",
      "Do not over-soak rice noodles",
      "Top with crushed peanuts right before serving"
    ]
  },
  {
    title: "Mushroom Risotto",
    description: "Creamy Arborio rice slowly cooked with sautéed mushrooms and parmesan",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800",
    rating: 4.7,
    count: 175,
    prepTime: "15 mins",
    cookTime: "30 mins",
    servings: "4 people",
    easyBadge: "Medium",
    cuisineBadge: "Italian",
    extendedPrep: true,
    ingredients: [
      "1.5 cups Arborio risotto rice",
      "250g cremini mushrooms, sliced",
      "4 cups warm vegetable broth",
      "1/2 cup grated parmesan cheese",
      "1 small onion & 2 tbsp butter"
    ],
    instructions: [
      "Saute sliced mushrooms in butter until browned, then set aside.",
      "Cook diced onion, then stir in Arborio rice.",
      "Add warm broth one ladle at a time, stirring as it absorbs.",
      "Fold in mushrooms, butter, and parmesan before serving."
    ],
    calories: "490 kcal",
    carbs: "68g",
    fiber: "4g",
    protein: "14g",
    fat: "17g",
    sodium: "560mg",
    tips: [
      "Keep the broth warm so it does not cool down the rice",
      "Stir consistently for natural creaminess",
      "Stir in cheese off the heat"
    ]
  },
  {
    title: "Shakshuka Skillet",
    description: "Poached eggs in a spiced tomato, bell pepper, and onion sauce",
    image: "https://images.unsplash.com/photo-1590412200988-a436970781fa?w=800",
    rating: 4.8,
    count: 263,
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: "3 people",
    easyBadge: "Easy",
    cuisineBadge: "Middle Eastern",
    extendedPrep: false,
    ingredients: [
      "4 large eggs",
      "400g crushed tomatoes",
      "1 red bell pepper, diced",
      "1 onion, finely chopped",
      "Cumin, paprika & feta cheese"
    ],
    instructions: [
      "Saute onion and bell pepper until soft, then add garlic, cumin, and paprika.",
      "Pour in crushed tomatoes and simmer for 10 minutes.",
      "Make four wells in the sauce and crack an egg into each.",
      "Cover and cook gently until egg whites are set, then add feta."
    ],
    calories: "320 kcal",
    carbs: "22g",
    fiber: "5g",
    protein: "15g",
    fat: "19g",
    sodium: "520mg",
    tips: [
      "Cook eggs over low-medium heat so yolks stay runny",
      "Warm bread alongside the skillet for dipping",
      "Add a pinch of cayenne for extra warmth"
    ]
  },
  {
    title: "Crispy Falafel Bowl",
    description: "Herb-packed chickpea falafel over greens, hummus, and tahini",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    rating: 4.7,
    count: 191,
    prepTime: "20 mins",
    cookTime: "15 mins",
    servings: "3 people",
    easyBadge: "Medium",
    cuisineBadge: "Middle Eastern",
    extendedPrep: false,
    ingredients: [
      "1.5 cups soaked dried chickpeas",
      "1 cup fresh parsley & cilantro",
      "1 onion & 3 cloves garlic",
      "Cumin & coriander",
      "Hummus, greens & tahini"
    ],
    instructions: [
      "Pulse soaked chickpeas, herbs, onion, garlic, and spices until coarse.",
      "Shape mixture into small patties or balls.",
      "Fry or bake until golden brown and crisp outside.",
      "Serve over greens with hummus and tahini drizzle."
    ],
    calories: "450 kcal",
    carbs: "48g",
    fiber: "11g",
    protein: "17g",
    fat: "22g",
    sodium: "580mg",
    tips: [
      "Use soaked dried chickpeas rather than canned for best texture",
      "Chill the mixture briefly before shaping",
      "Drizzle tahini just before serving"
    ]
  },
  {
    title: "Chicken Fajita Bowl",
    description: "Sizzling fajita chicken and peppers over rice and black beans",
    image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800",
    rating: 4.6,
    count: 208,
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: "3 people",
    easyBadge: "Easy",
    cuisineBadge: "Mexican",
    extendedPrep: false,
    ingredients: [
      "400g chicken strips",
      "2 bell peppers & 1 onion, sliced",
      "1.5 cups cooked rice",
      "1/2 cup black beans",
      "Fajita seasoning, salsa & lime"
    ],
    instructions: [
      "Toss chicken strips with fajita seasoning and olive oil.",
      "Sear chicken in a hot skillet until cooked through, then set aside.",
      "Saute sliced peppers and onions until charred at the edges.",
      "Serve over rice and black beans with salsa and lime."
    ],
    calories: "510 kcal",
    carbs: "54g",
    fiber: "8g",
    protein: "35g",
    fat: "16g",
    sodium: "610mg",
    tips: [
      "Slice peppers and onions evenly so they cook together",
      "Keep the pan hot when searing chicken and veggies",
      "Add fresh cilantro and lime on top"
    ]
  },
  {
    title: "Teriyaki Salmon Rice Bowl",
    description: "Glazed teriyaki salmon over steamed jasmine rice, edamame, and sesame",
    image: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=800",
    rating: 4.8,
    count: 274,
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: "2 people",
    easyBadge: "Easy",
    cuisineBadge: "Asian",
    extendedPrep: false,
    ingredients: [
      "2 salmon fillets",
      "1.5 cups cooked jasmine rice",
      "1/2 cup shelled edamame",
      "Soy sauce, honey & ginger",
      "Sesame seeds & scallions"
    ],
    instructions: [
      "Mix soy sauce, honey, garlic, and ginger in a small bowl.",
      "Pan-sear salmon, then pour in the sauce and simmer until glazed.",
      "Serve salmon over steamed rice with warm edamame.",
      "Sprinkle with sesame seeds and scallions."
    ],
    calories: "530 kcal",
    carbs: "56g",
    fiber: "4g",
    protein: "33g",
    fat: "19g",
    sodium: "740mg",
    tips: [
      "Watch the glaze closely at the end so honey does not burn",
      "Pair with crisp cucumber slices",
      "Toast sesame seeds lightly for extra aroma"
    ]
  },
  {
    title: "Greek Chicken Souvlaki",
    description: "Lemon-herb marinated chicken skewers with tzatziki, pita, and tomatoes",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800",
    rating: 4.7,
    count: 189,
    prepTime: "20 mins",
    cookTime: "14 mins",
    servings: "4 people",
    easyBadge: "Easy",
    cuisineBadge: "Greek",
    extendedPrep: false,
    ingredients: [
      "500g chicken cubes",
      "Olive oil, lemon juice & oregano",
      "4 pita breads",
      "1/2 cup tzatziki sauce",
      "Tomatoes, cucumber & red onion"
    ],
    instructions: [
      "Marinate chicken cubes with olive oil, lemon juice, garlic, and oregano.",
      "Thread chicken onto skewers and grill or pan-sear until cooked.",
      "Warm pita bread and chop fresh vegetables.",
      "Serve skewers with warm pita, salad, and tzatziki."
    ],
    calories: "465 kcal",
    carbs: "36g",
    fiber: "3g",
    protein: "34g",
    fat: "20g",
    sodium: "550mg",
    tips: [
      "Soak wooden skewers in water before grilling",
      "Chicken thighs stay juicy on skewers",
      "Serve with extra lemon wedges"
    ]
  },
  {
    title: "Creamy Tomato Basil Soup",
    description: "Velvety tomato soup with sweet basil and cream",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
    rating: 4.5,
    count: 162,
    prepTime: "10 mins",
    cookTime: "25 mins",
    servings: "4 people",
    easyBadge: "Easy",
    cuisineBadge: "Comfort",
    extendedPrep: false,
   ingredients: [
      "800g tomatoes",
      "2 cups broth",
      "1 onion & 3 cloves garlic",
      "1/3 cup heavy cream",
      "Fresh basil leaves & olive oil"
    ],
    instructions: [
      "Saute chopped onion and garlic in olive oil until soft.",
      "Add tomatoes and broth, then simmer for 15 minutes.",
      "Blend until smooth and return to low heat.",
      "Stir in heavy cream and fresh basil leaves before serving."
    ],
    calories: "290 kcal",
    carbs: "21g",
    fiber: "4g",
    protein: "6g",
    fat: "21g",
    sodium: "590mg",
    tips: [
      "A small pinch of sugar balances acidic tomatoes",
      "Pair with toasted bread",
      "Save fresh basil leaves for garnish"
    ]
  },
  {
    title: "Shrimp Garlic Butter Pasta",
    description: "Pasta tossed with garlicky lemon butter shrimp and fresh parsley",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800",
    rating: 4.8,
    count: 236,
    prepTime: "12 mins",
    cookTime: "12 mins",
    servings: "3 people",
    easyBadge: "Easy",
    cuisineBadge: "Seafood",
    extendedPrep: false,
    ingredients: [
      "300g linguine or spaghetti",
      "350g peeled shrimp",
      "3 tbsp butter & 1 tbsp olive oil",
      "4 cloves garlic, minced",
      "Lemon juice & fresh parsley"
    ],
    instructions: [
      "Cook pasta in salted boiling water until done, then drain.",
      "Saute minced garlic in butter and olive oil for 30 seconds.",
      "Add shrimp and cook 2 to 3 minutes per side until pink.",
      "Toss in pasta, lemon juice, and parsley, then serve."
    ],
    calories: "520 kcal",
    carbs: "55g",
    fiber: "3g",
    protein: "31g",
    fat: "19g",
    sodium: "640mg",
    tips: [
      "Shrimp cook fast—remove from heat once pink",
      "Add lemon juice near the end for bright flavor",
      "Prep garlic ahead so it does not burn"
    ]
  },
  {
    title: "Lentil Veggie Curry",
    description: "Hearty red lentils simmered with spinach, coconut milk, and spices",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    rating: 4.6,
    count: 179,
    prepTime: "10 mins",
    cookTime: "25 mins",
    servings: "4 people",
    easyBadge: "Easy",
    cuisineBadge: "Vegan",
    extendedPrep: false,
    ingredients: [
      "1 cup red lentils, rinsed",
      "400ml coconut milk",
      "1.5 cups vegetable broth",
      "2 cups fresh spinach",
      "Curry powder & turmeric"
    ],
    instructions: [
      "Saute onion, garlic, and ginger, then stir in curry powder and turmeric.",
      "Add rinsed red lentils, coconut milk, and vegetable broth.",
      "Simmer for 18 to 20 minutes until lentils are soft and thick.",
      "Stir in spinach until wilted and serve warm."
    ],
    calories: "410 kcal",
    carbs: "44g",
    fiber: "12g",
    protein: "17g",
    fat: "19g",
    sodium: "480mg",
    tips: [
      "Red lentils thicken the curry naturally",
      "Stir occasionally near the end",
      "Top with fresh cilantro and lime"
    ]
  },
  {
    title: "Berry Pancakes Stack",
    description: "Fluffy pancakes layered with fresh berries and maple syrup",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
    rating: 4.9,
    count: 295,
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: "3 people",
    easyBadge: "Easy",
    cuisineBadge: "Breakfast",
    extendedPrep: false,
    ingredients: [
      "1.5 cups flour",
      "1.25 cups milk",
      "1 egg, 2 tbsp melted butter & sugar",
      "1.5 tsp baking powder",
      "Mixed berries & maple syrup"
    ],
    instructions: [
      "Whisk flour, sugar, baking powder, and salt in a bowl.",
      "Stir in milk, egg, and melted butter until combined.",
      "Cook ladlefuls of batter on a skillet until bubbles form, then flip.",
      "Stack with fresh berries and drizzle with maple syrup."
    ],
    calories: "440 kcal",
    carbs: "64g",
    fiber: "4g",
    protein: "11g",
    fat: "15g",
    sodium: "410mg",
    tips: [
      "Do not over-mix the batter so pancakes stay fluffy",
      "Cook over medium heat",
      "Add berries right before serving"
    ]
  }
];

var currentIndex = 0;

function displayRecipe() {
  var meal = recipes[currentIndex];

  document.getElementById("recipeImg").src = meal.image;
  document.getElementById("recipeImg").alt = meal.title;
  document.getElementById("recipeRating").innerHTML = meal.rating;
  document.getElementById("recipeCount").innerHTML = meal.count;

  document.getElementById("prepTime").innerHTML = meal.prepTime;
  document.getElementById("cookTime").innerHTML = meal.cookTime;
  document.getElementById("servings").innerHTML = meal.servings;

  document.getElementById("recipeBadges").innerHTML =
    '<span class="badge rounded-pill bg-success-subtle text-success px-3 py-2">' + meal.easyBadge + '</span>' +
    '<span class="badge rounded-pill bg-primary-subtle text-primary px-3 py-2">' + meal.cuisineBadge + '</span>';

  document.getElementById("recipeTitle").innerHTML = meal.title;
  document.getElementById("recipeDesc").innerHTML = meal.description;

  if (meal.extendedPrep == true) {
    document.getElementById("prepAlert").style.display = "flex";
  } else {
    document.getElementById("prepAlert").style.display = "none";
  }

  var cartona = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    cartona +=
      '<li class="d-flex align-items-center gap-2">' +
        '<span class="step-badge">' + (i + 1) + '</span>' +
        '<span>' + meal.ingredients[i] + '</span>' +
      '</li>';
  }
  document.getElementById("ingredientsList").innerHTML = cartona;

  cartona = "";
  for (var i = 0; i < meal.instructions.length; i++) {
    cartona +=
      '<li class="d-flex align-items-start gap-3">' +
        '<span class="instruction-num">' + (i + 1) + '</span>' +
        '<span>' + meal.instructions[i] + '</span>' +
      '</li>';
  }
  document.getElementById("instructionsList").innerHTML = cartona;

  document.getElementById("calVal").innerHTML = meal.calories;
  document.getElementById("carbVal").innerHTML = meal.carbs;
  document.getElementById("fiberVal").innerHTML = meal.fiber;
  document.getElementById("protVal").innerHTML = meal.protein;
  document.getElementById("fatVal").innerHTML = meal.fat;
  document.getElementById("sodVal").innerHTML = meal.sodium;

  cartona = "";
  for (var i = 0; i < meal.tips.length; i++) {
    cartona +=
      '<div class="tip-box d-flex align-items-center gap-3 p-3 rounded-3">' +
        '<i class="fa-solid fa-circle-check tip-icon"></i>' +
        '<span class="tip-text">' + meal.tips[i] + '</span>' +
      '</div>';
  }
  document.getElementById("tipsList").innerHTML = cartona;
}

document.getElementById("tryAnotherBtn").onclick = function () {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  if (randomIndex == currentIndex && recipes.length > 1) {
    randomIndex = (currentIndex + 1) % recipes.length;
  }
  currentIndex = randomIndex;
  displayRecipe();
};

displayRecipe();