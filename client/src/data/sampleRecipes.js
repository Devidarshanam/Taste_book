// src/data/sampleRecipes.js
const sampleRecipes = [
  {
    id: '1',
    title: 'Veg Biryani',
    type: 'veg',
    image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/veg-biryani-recipe.jpg',
    ingredients: [
      '1 cup basmati rice',
      '1 cup mixed vegetables',
      '1 onion',
      'Biryani masala',
      'Spices, salt, oil'
    ],
    steps: [
      'Wash and soak rice for 30 mins.',
      'Sauté onion and spices in oil.',
      'Add vegetables and cook.',
      'Add soaked rice and water.',
      'Cook until done and serve hot.'
    ]
  },
  {
    id: '2',
    title: 'Chicken Curry',
    type: 'nonveg',
    image: 'https://www.cubesnjuliennes.com/wp-content/uploads/2020/01/Chicken-Curry-Recipe.jpg',
    ingredients: [
      '500g chicken',
      '2 onions, 2 tomatoes',
      'Ginger garlic paste',
      'Spices, oil, salt'
    ],
    steps: [
      'Heat oil, add onions and sauté.',
      'Add ginger garlic paste, cook.',
      'Add tomatoes and spices.',
      'Add chicken and cook until tender.',
      'Garnish and serve with rice.'
    ]
  }
];

export default sampleRecipes;
