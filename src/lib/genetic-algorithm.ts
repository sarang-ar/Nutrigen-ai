import { FoodItem, FOOD_DATABASE } from '@/data/foods';

interface MacroTarget {
    calories: number;
    protein?: number; // percentage or grams, simplifed to calories for now
}

export interface DailyMealPlan {
    breakfast: FoodItem;
    lunch: FoodItem;
    dinner: FoodItem;
    snack: FoodItem;
    totalCalories: number;
    totalCost: number;
    fitnessScore: number;
}

const POPULATION_SIZE = 100;
const GENERATIONS = 50;
const MUTATION_RATE = 0.2;

export class MealPlanGenerator {
    private targetCalories: number;
    private preferences: any;
    private availableFoods: FoodItem[];

    constructor(targetCalories: number, preferences: any) {
        this.targetCalories = targetCalories;
        this.preferences = preferences;
        // Filter foods based on basic dietary type immediately
        this.availableFoods = this.filterFoods(FOOD_DATABASE, preferences);
    }

    private filterFoods(foods: FoodItem[], prefs: any): FoodItem[] {
        return foods.filter(food => {
            // Strict Diet Filter
            if (prefs.dietaryType === 'Vegetarian' && food.dietaryType === 'Non-Vegetarian') return false;
            if (prefs.dietaryType === 'Vegan' && (food.dietaryType === 'Non-Vegetarian' || food.dietaryType === 'Vegetarian')) return false;

            // Dislikes Filter
            if (prefs.dislikedFoods?.some((dislike: string) => food.name.toLowerCase().includes(dislike.toLowerCase()))) return false;

            return true;
        });
    }

    private getRandomFood(category: 'Breakfast' | 'Main' | 'Snack'): FoodItem {
        const categoryFoods = this.availableFoods.filter(f => f.category === category);
        if (categoryFoods.length === 0) {
            // Fallback if no foods match criteria (should not happen with good DB)
            return FOOD_DATABASE.filter(f => f.category === category)[0];
        }
        return categoryFoods[Math.floor(Math.random() * categoryFoods.length)];
    }

    private createIndividual(): DailyMealPlan {
        const breakfast = this.getRandomFood('Breakfast');
        const lunch = this.getRandomFood('Main');
        const dinner = this.getRandomFood('Main');
        const snack = this.getRandomFood('Snack');

        const totalCalories = breakfast.calories + lunch.calories + dinner.calories + snack.calories;
        const totalCost = breakfast.price + lunch.price + dinner.price + snack.price;

        return {
            breakfast,
            lunch,
            dinner,
            snack,
            totalCalories,
            totalCost,
            fitnessScore: 0
        };
    }

    private calculateFitness(plan: DailyMealPlan): number {
        // 1. Calorie Diff (Lower diff is better)
        const caloricDiff = Math.abs(this.targetCalories - plan.totalCalories);

        // Exponential penalty for calorie deviation to forcefully match target
        let score = 5000 / (1 + caloricDiff);

        // 2. Cuisine Bonus
        if (this.preferences.cuisinePreferences?.length > 0) {
            const meals = [plan.breakfast, plan.lunch, plan.dinner, plan.snack];
            const matches = meals.filter(m => this.preferences.cuisinePreferences.includes(m.cuisine)).length;
            score += matches * 20; // Reduced bonus to prioritize calories
        }

        // 3. Budget Constraint
        if (this.preferences.budget && plan.totalCost > this.preferences.budget) {
            const costDiff = plan.totalCost - this.preferences.budget;
            // Strong penalty for exceeding budget
            score -= (costDiff * 100);
        } else if (this.preferences.budget && plan.totalCost <= this.preferences.budget) {
            // Slight bonus for staying under budget
            score += 50;
        }

        return Math.max(0, score);
    }

    private mutate(plan: DailyMealPlan): DailyMealPlan {
        const newPlan = { ...plan };
        if (Math.random() < 0.25) newPlan.breakfast = this.getRandomFood('Breakfast');
        else if (Math.random() < 0.5) newPlan.lunch = this.getRandomFood('Main');
        else if (Math.random() < 0.75) newPlan.dinner = this.getRandomFood('Main');
        else newPlan.snack = this.getRandomFood('Snack');

        newPlan.totalCalories = newPlan.breakfast.calories + newPlan.lunch.calories + newPlan.dinner.calories + newPlan.snack.calories;
        newPlan.totalCost = newPlan.breakfast.price + newPlan.lunch.price + newPlan.dinner.price + newPlan.snack.price;
        return newPlan;
    }

    private crossover(parent1: DailyMealPlan, parent2: DailyMealPlan): DailyMealPlan {
        // Single point crossover
        const newPlan = {
            breakfast: Math.random() > 0.5 ? parent1.breakfast : parent2.breakfast,
            lunch: Math.random() > 0.5 ? parent1.lunch : parent2.lunch,
            dinner: Math.random() > 0.5 ? parent1.dinner : parent2.dinner,
            snack: Math.random() > 0.5 ? parent1.snack : parent2.snack,
            totalCalories: 0,
            totalCost: 0,
            fitnessScore: 0
        };
        newPlan.totalCalories = newPlan.breakfast.calories + newPlan.lunch.calories + newPlan.dinner.calories + newPlan.snack.calories;
        newPlan.totalCost = newPlan.breakfast.price + newPlan.lunch.price + newPlan.dinner.price + newPlan.snack.price;
        return newPlan;
    }

    public generate(): DailyMealPlan {
        // Initialize Population
        let population = Array.from({ length: POPULATION_SIZE }, () => this.createIndividual());

        // Evolve
        for (let gen = 0; gen < GENERATIONS; gen++) {
            // Evaluate Fitness
            population.forEach(ind => ind.fitnessScore = this.calculateFitness(ind));

            // Selection (Tournament)
            const newPopulation: DailyMealPlan[] = [];
            // Keep best individual (Elitism)
            population.sort((a, b) => b.fitnessScore - a.fitnessScore);
            newPopulation.push(population[0]);

            while (newPopulation.length < POPULATION_SIZE) {
                const parent1 = population[Math.floor(Math.random() * POPULATION_SIZE)];
                const parent2 = population[Math.floor(Math.random() * POPULATION_SIZE)];

                let child = this.crossover(parent1, parent2);

                if (Math.random() < MUTATION_RATE) {
                    child = this.mutate(child);
                }

                newPopulation.push(child);
            }
            population = newPopulation;
        }

        // Final Sort
        population.forEach(ind => ind.fitnessScore = this.calculateFitness(ind));
        population.sort((a, b) => b.fitnessScore - a.fitnessScore);

        // Normalize to exact target
        return this.normalizeToTarget(population[0]);
    }

    private normalizeToTarget(plan: DailyMealPlan): DailyMealPlan {
        const ratio = this.targetCalories / plan.totalCalories;

        const scaleFood = (food: FoodItem) => ({
            ...food,
            calories: Math.round(food.calories * ratio),
            protein: Math.round(food.protein * ratio),
            carbs: Math.round(food.carbs * ratio),
            fat: Math.round(food.fat * ratio),
            price: Number((food.price * ratio).toFixed(2)),
        });

        const scaledPlan: DailyMealPlan = {
            breakfast: scaleFood(plan.breakfast),
            lunch: scaleFood(plan.lunch),
            dinner: scaleFood(plan.dinner),
            snack: scaleFood(plan.snack),
            totalCalories: Math.round(plan.totalCalories * ratio),
            totalCost: 0,
            fitnessScore: plan.fitnessScore
        };
        scaledPlan.totalCost = scaledPlan.breakfast.price + scaledPlan.lunch.price + scaledPlan.dinner.price + scaledPlan.snack.price;

        // Fix rounding errors to match exactly
        const currentTotal = scaledPlan.breakfast.calories + scaledPlan.lunch.calories + scaledPlan.dinner.calories + scaledPlan.snack.calories;
        const diff = this.targetCalories - currentTotal;

        if (diff !== 0) {
            // Add/Subtract diff from Lunch (usually biggest meal)
            scaledPlan.lunch.calories += diff;
            scaledPlan.totalCalories = this.targetCalories;
        }

        return scaledPlan;
    }
}
