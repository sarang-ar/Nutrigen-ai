export interface FoodItem {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    category: 'Breakfast' | 'Main' | 'Snack';
    dietaryType: 'Vegetarian' | 'Non-Vegetarian' | 'Vegan';
    cuisine: string;
    price: number;
}

export const FOOD_DATABASE: FoodItem[] = [
    // Breakfast
    { id: 'b1', name: 'Oatmeal with Berries', calories: 300, protein: 10, carbs: 50, fat: 5, category: 'Breakfast', dietaryType: 'Vegan', cuisine: 'American', price: 3.50 },
    { id: 'b2', name: 'Scrambled Eggs & Toast', calories: 400, protein: 20, carbs: 30, fat: 20, category: 'Breakfast', dietaryType: 'Non-Vegetarian', cuisine: 'American', price: 4.00 },
    { id: 'b3', name: 'Vegetable Omelette', calories: 350, protein: 18, carbs: 10, fat: 25, category: 'Breakfast', dietaryType: 'Vegetarian', cuisine: 'American', price: 4.50 },
    { id: 'b4', name: 'Greek Yogurt Parfait', calories: 320, protein: 22, carbs: 40, fat: 8, category: 'Breakfast', dietaryType: 'Vegetarian', cuisine: 'European', price: 5.00 },
    { id: 'b5', name: 'Avocado Toast', calories: 350, protein: 8, carbs: 45, fat: 18, category: 'Breakfast', dietaryType: 'Vegan', cuisine: 'American', price: 6.50 },
    { id: 'b6', name: 'Poha', calories: 250, protein: 5, carbs: 45, fat: 5, category: 'Breakfast', dietaryType: 'Vegan', cuisine: 'Indian', price: 2.50 },
    { id: 'b7', name: 'Masala Dosa', calories: 450, protein: 10, carbs: 60, fat: 15, category: 'Breakfast', dietaryType: 'Vegetarian', cuisine: 'Indian', price: 3.00 },

    // Mains (Lunch/Dinner)
    { id: 'm1', name: 'Grilled Chicken Salad', calories: 450, protein: 40, carbs: 15, fat: 20, category: 'Main', dietaryType: 'Non-Vegetarian', cuisine: 'American', price: 8.50 },
    { id: 'm2', name: 'Lentil Soup (Dal) & Rice', calories: 400, protein: 18, carbs: 65, fat: 8, category: 'Main', dietaryType: 'Vegan', cuisine: 'Indian', price: 4.00 },
    { id: 'm3', name: 'Paneer Butter Masala & Roti', calories: 600, protein: 25, carbs: 50, fat: 35, category: 'Main', dietaryType: 'Vegetarian', cuisine: 'Indian', price: 7.50 },
    { id: 'm4', name: 'Quinoa Bowl with Tofu', calories: 500, protein: 22, carbs: 55, fat: 18, category: 'Main', dietaryType: 'Vegan', cuisine: 'Fusion', price: 9.00 },
    { id: 'm5', name: 'Salmon with Asparagus', calories: 550, protein: 35, carbs: 10, fat: 30, category: 'Main', dietaryType: 'Non-Vegetarian', cuisine: 'European', price: 14.00 },
    { id: 'm6', name: 'Chicken Tikka Masala', calories: 650, protein: 45, carbs: 30, fat: 40, category: 'Main', dietaryType: 'Non-Vegetarian', cuisine: 'Indian', price: 10.00 },
    { id: 'm7', name: 'Pasta Primavera', calories: 520, protein: 14, carbs: 70, fat: 18, category: 'Main', dietaryType: 'Vegetarian', cuisine: 'Italian', price: 8.00 },
    { id: 'm8', name: 'Beef Stir Fry', calories: 600, protein: 35, carbs: 40, fat: 28, category: 'Main', dietaryType: 'Non-Vegetarian', cuisine: 'Chinese', price: 12.00 },
    { id: 'm9', name: 'Vegetable Curry', calories: 400, protein: 10, carbs: 50, fat: 15, category: 'Main', dietaryType: 'Vegan', cuisine: 'Indian', price: 6.50 },
    { id: 'm10', name: 'Shrimp Tacos', calories: 480, protein: 25, carbs: 40, fat: 20, category: 'Main', dietaryType: 'Non-Vegetarian', cuisine: 'Mexican', price: 11.00 },

    // Snacks
    { id: 's1', name: 'Almonds (Handful)', calories: 160, protein: 6, carbs: 6, fat: 14, category: 'Snack', dietaryType: 'Vegan', cuisine: 'Global', price: 2.00 },
    { id: 's2', name: 'Protein Bar', calories: 200, protein: 20, carbs: 20, fat: 5, category: 'Snack', dietaryType: 'Vegetarian', cuisine: 'Global', price: 3.50 },
    { id: 's3', name: 'Hummus & Carrots', calories: 150, protein: 6, carbs: 15, fat: 8, category: 'Snack', dietaryType: 'Vegan', cuisine: 'Middle Eastern', price: 4.00 },
    { id: 's4', name: 'Fruit Salad', calories: 120, protein: 2, carbs: 30, fat: 0, category: 'Snack', dietaryType: 'Vegan', cuisine: 'Global', price: 3.00 },
    { id: 's5', name: 'Boiled Egg', calories: 70, protein: 6, carbs: 1, fat: 5, category: 'Snack', dietaryType: 'Non-Vegetarian', cuisine: 'Global', price: 1.00 },
];
