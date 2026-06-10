import { GoogleGenerativeAI } from '@google/generative-ai';

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

async function callGeminiWithRetry<T>(fn: () => Promise<T>): Promise<T> {
    let lastError: any;
    for (let i = 0; i < MAX_RETRIES; i++) {
        try {
            return await fn();
        } catch (error: any) {
            lastError = error;
            if (error.status === 429 || error.message?.includes('429') || error.status === 503 || error.message?.includes('503')) {
                console.warn(`Gemini API busy (429/503). Retry ${i + 1}/${MAX_RETRIES}`);
                if (i < MAX_RETRIES - 1) {
                    await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * (i + 1))); // Exponential backoff
                    continue;
                }
            }
            throw error; // Re-throw non-429 errors immediately
        }
    }
    throw new Error(`Gemini API Failed after ${MAX_RETRIES} retries: ${lastError?.message}`);
}


export async function generatePersonalizedPlan(userProfile: any) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not set in environment variables');
        }
        console.log('Initializing Gemini with Key:', apiKey.substring(0, 8) + '...');

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
        });

        const prompt = `
        Create a 1-day meal plan (Breakfast, Lunch, Dinner, Snack) for a user with these stats:
        - Target: ${userProfile.dailyCalorieTarget} calories (Total sum must be close to this).
        - Diet: ${userProfile.dietaryType}
        - Cuisine Preferences: ${userProfile.cuisinePreferences?.join(', ') || 'Any'}
        - Medical Conditions/Needs: ${userProfile.medicalConditions?.join(', ') || 'None'}
        - Dislikes/Allergies: ${userProfile.dislikedFoods?.join(', ') || 'None'}, ${userProfile.allergies?.join(', ') || 'None'}
        - Daily Budget: $${userProfile.budget ? userProfile.budget : 'Flexible'}

        Rules:
        1. Meals must be real, appetizing dishes.
        2. Vary the cuisines based on preferences.
        3. Estimate accurate macros (Calories, Protein, Carbs, Fat) and cost for each meal.
        4. If a budget is specified, ensure the total cost of the day does not exceed the budget.
        
        Return valid JSON with this structure:
        {
            "plan": {
                "breakfast": { "name": "Dish Name", "cuisine": "Cuisine", "calories": 400, "protein": 20, "carbs": 30, "fat": 20, "cost": 4.50 },
                "lunch": { "name": "Dish Name", "cuisine": "Cuisine", "calories": 600, "protein": 40, "carbs": 50, "fat": 25, "cost": 7.00 },
                "dinner": { "name": "Dish Name", "cuisine": "Cuisine", "calories": 500, "protein": 35, "carbs": 40, "fat": 20, "cost": 8.50 },
                "snack": { "name": "Dish Name", "cuisine": "Cuisine", "calories": 200, "protein": 10, "carbs": 20, "fat": 10, "cost": 2.00 },
                "totalCalories": 1700,
                "totalCost": 22.00
            },
            "insights": {
                "analysis": "Explain WHY this specific plan is suitable for the user based on their goal (e.g., 'High protein for muscle gain', 'Balanced macros for maintenance'). Be specific and encouraging.",
                "tips": ["Tip 1", "Tip 2", "Tip 3"]
            }
        }
        `;

        const result = await callGeminiWithRetry(() => model.generateContent(prompt));
        const response = result.response;
        const text = response.text();

        console.log("Gemini Raw Response:", text); // Debugging

        try {
            return JSON.parse(text);
        } catch (e) {
            console.warn("Direct JSON parse failed in generatePersonalizedPlan, attempting cleanup...");
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                console.error("Failed to extract JSON. Raw text:", text);
                throw new Error('Failed to output valid JSON. Please try again.');
            }
            return JSON.parse(jsonMatch[0]);
        }

    } catch (error: any) {
        console.error('Gemini Generation Error:', error);
        if (error.message && error.message.includes('404')) {
            throw new Error('Gemini API not enabled. Please enable "Generative Language API" in Google Cloud Console.');
        }
        throw error;
    }
}

export async function generateWeeklyPlan(userProfile: any) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not set');
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        const prompt = `
        Create a 7-day meal plan (Breakfast, Lunch, Dinner, Snack) for a user:
        - Target: ${userProfile.dailyCalorieTarget} calories/day.
        - Diet: ${userProfile.dietaryType}
        - Cuisine Preferences: ${userProfile.cuisinePreferences?.join(', ') || 'Any'}
        - Medical Conditions/Needs: ${userProfile.medicalConditions?.join(', ') || 'None'}
        - Dislikes/Allergies: ${userProfile.dislikedFoods?.join(', ') || 'None'}, ${userProfile.allergies?.join(', ') || 'None'}
        - Daily Budget: $${userProfile.budget ? userProfile.budget : 'Flexible'}

        Rules:
        1. Meals must be real, appetizing dishes.
        2. Ensure variety across the week (don't repeat the same meal every day).
        3. Approximate macros and cost per meal.
        4. If a budget is specified, ensure the total cost of each day does not exceed the budget.
        
        Return valid JSON:
        {
            "week": [
                {
                    "day": "Monday",
                    "meals": {
                        "breakfast": { "name": "...", "cuisine": "...", "calories": 400, "protein": 20, "carbs": 30, "fat": 20, "cost": 4.50 },
                        "lunch": { ... },
                        "dinner": { ... },
                        "snack": { ... }
                    },
                    "totalCalories": 1700,
                    "totalProtein": 100,
                    "totalCarbs": 150,
                    "totalFat": 60,
                    "totalCost": 22.00
                },
                ... (for all 7 days)
            ],
            "insights": {
                "analysis": "Weekly overview...",
                "tips": ["Tip 1", "Tip 2"]
            }
        }
        `;

        const result = await callGeminiWithRetry(() => model.generateContent(prompt));
        const text = result.response.text();
        console.log("Gemini Weekly Response:", text.substring(0, 200) + "...");

        try {
            return JSON.parse(text);
        } catch (e) {
            console.warn("Direct JSON parse failed in generateWeeklyPlan, attempting cleanup...");
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                console.error("Failed to extract JSON. Raw text:", text);
                throw new Error('Failed to output valid JSON. Please try again.');
            }
            return JSON.parse(jsonMatch[0]);
        }

    } catch (error) {
        console.error('Gemini Weekly Generation Error:', error);
        throw error;
    }
}

export async function generateMealReplacement(currentMeal: any, userProfile: any) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY is not set');

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `
        Suggest a replacement for this meal: "${currentMeal.name}" (${currentMeal.calories} kcal).
        User Preferences:
        - Diet: ${userProfile.dietaryType}
        - Avoid: ${userProfile.dislikedFoods?.join(', ') || 'None'}
        
        The replacement should be similar in calories but different in taste/ingredients.
        
        Return valid JSON for just the ONE meal object:
        {
            "name": "New Dish Name",
            "cuisine": "Cuisine",
            "calories": 450,
            "protein": 25,
            "carbs": 40,
            "fat": 20
        }
        `;

        const result = await callGeminiWithRetry(() => model.generateContent(prompt));
        const text = result.response.text();
        try {
            return JSON.parse(text);
        } catch (e) {
            console.warn("Direct JSON parse failed in generateMealReplacement, attempting cleanup...");
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                console.error("Failed to extract JSON. Raw text:", text);
                throw new Error('Failed to output valid JSON. Please try again.');
            }
            return JSON.parse(jsonMatch[0]);
        }

    } catch (error) {
        console.error('Gemini Replacement Error:', error);
        throw error;
    }
}

export async function generateGroceryList(plan: any) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY is not set');

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: { responseMimeType: "application/json" }
        });

        const prompt = `
        Analyze this meal plan and create a consolidated grocery list.
        Meal Plan: ${JSON.stringify(plan)}

        Rules:
        1. Extract all ingredients needed for these meals.
        2. Consolidate quantities (e.g., if two meals need 1 onion, list "2 onions").
        3. Group ingredients by category (Produce, Meat/Seafood, Dairy/Eggs, Pantry/Grains, Frozen, Spices/Condiments).
        4. Exclude water, salt, and pepper (assume user has these).
        5. Estimate reasonable quantities for a single person servings if not specified.

        Return valid JSON:
        {
            "categories": [
                {
                    "name": "Produce",
                    "items": [
                        { "name": "Spinach", "quantity": "1 bunch", "checked": false },
                        { "name": "Apples", "quantity": "4", "checked": false }
                    ]
                },
                ...
            ]
        }
        `;

        let retries = 3;
        while (retries > 0) {
            try {
                const result = await model.generateContent(prompt);
                const text = result.response.text();
                console.log("Gemini Grocery List Raw Response (First 100 chars):", text.substring(0, 100) + "...");

                try {
                    return JSON.parse(text);
                } catch (e) {
                    console.warn("Direct JSON parse failed, attempting cleanup...");
                    // Remove markdown code blocks if present
                    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
                    // Try to find the JSON object
                    const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

                    if (!jsonMatch) {
                        console.error("Failed to extract JSON. Raw text:", text);
                        throw new Error('Failed to output valid JSON. Please try again.');
                    }
                    return JSON.parse(jsonMatch[0]);
                }
            } catch (error: any) {
                if (error.status === 429 || error.message?.includes('429') || error.status === 503 || error.message?.includes('503')) {
                    console.warn(`Gemini API busy (429/503). Retries left: ${retries}`);
                    retries--;
                    if (retries === 0) throw new Error('AI service is busy. Please try again in a minute.');
                    await new Promise(resolve => setTimeout(resolve, 2000));
                } else {
                    throw error;
                }
            }
        }
        throw new Error('Failed to get response after multiple retries.'); // Should not be reached if retries > 0
    } catch (error) {
        console.error('Gemini Grocery List Error:', error);
        throw error;
    }
}

export async function chatWithNutritionist(message: string, history: any[]) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error('Gemini API Key is missing in chatWithNutritionist');
            throw new Error('GEMINI_API_KEY is not set');
        }

        console.log('Gemini Chat: Initializing with key length:', apiKey.length);

        const genAI = new GoogleGenerativeAI(apiKey);
        const modelName = 'gemini-2.5-flash';
        console.log('Gemini Chat: Using model:', modelName);
        const model = genAI.getGenerativeModel({ model: modelName });

        let geminiHistory = history.map(msg => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
        }));

        // Gemini history must start with a user message
        const firstUserIndex = geminiHistory.findIndex(msg => msg.role === 'user');
        if (firstUserIndex !== -1) {
            geminiHistory = geminiHistory.slice(firstUserIndex);
        } else if (geminiHistory.length > 0 && geminiHistory[0].role === 'model') {
            // If no user message yet but history has model messages (e.g. initial greeting), ignore history
            geminiHistory = [];
        }

        console.log('Gemini Chat: History length:', geminiHistory.length);

        const chat = model.startChat({
            history: geminiHistory,
            generationConfig: {
                maxOutputTokens: 1000,
            },
            systemInstruction: {
                role: 'system',
                parts: [{ text: "You are a friendly and knowledgeable AI Nutritionist. Your goal is to help users improve their diet, health, and wellness. Provide evidence-based advice, suggest healthy food options, and explain nutritional concepts clearly. Be encouraging and supportive. If asked about medical diagnoses, clarify that you are an AI and suggest consulting a doctor." }]
            }
        } as any);

        // Retry logic for 429 (Too Many Requests)
        let retries = 3;
        while (retries > 0) {
            try {
                const result = await chat.sendMessage(message);
                const response = result.response;
                return response.text();
            } catch (error: any) {
                if (error.status === 429 || error.message?.includes('429') || error.status === 503 || error.message?.includes('503')) {
                    console.warn(`Gemini API busy (429/503). Retries left: ${retries}`);
                    retries--;
                    if (retries === 0) throw new Error('AI service is busy. Please try again in a minute.');
                    // Wait 2 seconds before retry
                    await new Promise(resolve => setTimeout(resolve, 2000));
                } else {
                    throw error;
                }
            }
        }
        throw new Error('Failed to get response');

    } catch (error) {
        console.error('Gemini Chat Error:', error);
        throw error;
    }
}

export async function generateRecipe(mealName: string, preferences: any) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY is not set');

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `
        Create a detailed recipe for: "${mealName}".
        Context:
        - Diet Type: ${preferences.dietType || 'Standard'}
        - Cuisine: ${preferences.cuisine || 'Any'}
        
        Rules:
        1. Provide precise measurements for ingredients.
        2. Steps should be clear and easy to follow.
        3. Macros should be per serving.
        
        Return valid JSON with this exact structure:
        {
            "name": "Recipe Name",
            "description": "Brief appetizing description.",
            "prepTime": "15 mins",
            "cookTime": "20 mins",
            "servings": 2,
            "calories": 450,
            "macros": { "protein": 25, "carbs": 40, "fat": 20 },
            "ingredients": [
                { "item": "Ingredient Name", "amount": "Quantity", "notes": "Prep notes (optional)" }
            ],
            "instructions": [
                "Step 1...",
                "Step 2..."
            ],
            "tips": ["Cooking tip", "Health tip"]
        }
        `;

        const result = await callGeminiWithRetry(() => model.generateContent(prompt));
        const text = result.response.text();
        
        try {
            return JSON.parse(text);
        } catch (e) {
            console.warn("Direct JSON parse failed in generateRecipe, attempting cleanup...");
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            const jsonMatch = cleanText.match(/\{[\s\S]*\}/);

            if (!jsonMatch) {
                console.error("Failed to extract JSON. Raw text:", text);
                throw new Error('Failed to output valid JSON. Please try again.');
            }
            return JSON.parse(jsonMatch[0]);
        }

    } catch (error) {
        console.error('Gemini Recipe Generation Error:', error);
        throw error;
    }
}
