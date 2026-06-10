import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, Utensils, Coffee, Sun, Moon, Apple, ChefHat, ShoppingBasket } from 'lucide-react';
import { RecipeModal } from './recipe-modal';
import { GroceryListModal } from './grocery-list-modal';

interface Meal {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    cuisine: string;
    category?: string;
    dietaryType?: string;
    cost?: number;
}

interface MealCardProps {
    title: string;
    meal: Meal;
    dayIndex?: number;
    type: string;
    onReplaceClick?: (dayIndex: number, type: string, meal: Meal) => void;
    showReplace?: boolean;
}

export function MealCard({ title, meal, dayIndex = 0, type, onReplaceClick, showReplace = true }: MealCardProps) {
    const [isRecipeModalOpen, setIsRecipeModalOpen] = useState(false);
    const [isGroceryModalOpen, setIsGroceryModalOpen] = useState(false);
    const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);
    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState<string | null>(null);

    const getMealIcon = (title: string) => {
        switch (title.toLowerCase()) {
            case 'breakfast': return <Coffee className="h-4 w-4 text-orange-500" />;
            case 'lunch': return <Sun className="h-4 w-4 text-yellow-500" />;
            case 'dinner': return <Moon className="h-4 w-4 text-indigo-500" />;
            case 'snack': return <Apple className="h-4 w-4 text-red-500" />;
            default: return <Utensils className="h-4 w-4 text-primary" />;
        }
    };

    const handleGenerateRecipe = async () => {
        setIsRecipeModalOpen(true);
        setIsLoadingRecipe(true);
        setRecipe(null); // Reset previous recipe
        setError(null); // Reset previous error
        try {
            console.log('Generating recipe for:', meal.name);
            const res = await fetch('/api/recipe/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    mealName: meal.name,
                    preferences: {
                        cuisine: meal.cuisine,
                        dietType: meal.dietaryType
                    }
                })
            });
            console.log('API Response Status:', res.status);
            const text = await res.text();
            console.log('API Response Raw Text:', text);

            let data;
            try {
                data = JSON.parse(text);
                console.log('API Response Parsed Data:', data);
            } catch (e) {
                console.error('Failed to parse API response:', e);
                throw new Error('Invalid server response');
            }

            if (res.ok) {
                setRecipe(data);
            } else {
                console.error('Recipe generation failed', data);
                // Defensive check: ensure we have a string error message
                const errorMessage = (data && data.error)
                    ? data.error
                    : (res.statusText || 'Failed to generate recipe. Please try again.');
                setError(errorMessage);
            }
        } catch (error: any) {
            console.error('Failed to generate recipe:', error);
            setError(error.message || 'An unexpected error occurred. Please try again.');
        } finally {
            setIsLoadingRecipe(false);
        }
    };

    // Construct a single-meal plan object for the modal
    const singleMealPlan = {
        name: `${meal.name} Grocery List`,
        week: [
            {
                day: 'Single Meal',
                meals: {
                    [type]: meal
                    // Other meals empty/ignored by backend logic ideally, 
                    // or we pretend it's the only meal.
                    // The backend consolidates ingredients from all meals in the 'week'.
                    // So we pass a structure that only has this meal.
                },
                totalCalories: meal.calories,
                totalProtein: meal.protein,
                totalCarbs: meal.carbs,
                totalFat: meal.fat
            }
        ]
    };


    return (
        <Card className="h-full border-l-4 border-l-primary hover:shadow-lg transition-shadow bg-card relative group overflow-hidden flex flex-col">
            {showReplace && onReplaceClick && (
                <div suppressHydrationWarning className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        variant="secondary"
                        size="icon"
                        className="h-7 w-7 rounded-full shadow-sm"
                        onClick={() => onReplaceClick(dayIndex, type, meal)}
                        title="Replace this meal"
                    >
                        <RefreshCw className="h-3.5 w-3.5 text-foreground" />
                    </Button>
                </div>
            )}
            <CardHeader className="pb-2 pt-4 px-4 space-y-2 flex-none">
                <div suppressHydrationWarning className="flex justify-between items-start">
                    <div suppressHydrationWarning className="flex items-center gap-2">
                        <div suppressHydrationWarning className="p-1.5 bg-muted rounded-full">
                            {getMealIcon(title)}
                        </div>
                        <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{title}</CardTitle>
                    </div>
                </div>
                <CardDescription className="font-bold text-foreground text-base line-clamp-2 min-h-[48px]" title={meal.name}>
                    {meal.name}
                </CardDescription>
                <div suppressHydrationWarning className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px] h-5 font-normal px-2">{meal.cuisine}</Badge>
                </div>
            </CardHeader>
            <CardContent className="px-4 pb-4 flex-1 flex flex-col justify-end">
                <div suppressHydrationWarning className="flex justify-between items-center text-xs text-muted-foreground mt-2 pt-3 border-t">
                    <div suppressHydrationWarning className="flex flex-col">
                        <span className="font-bold text-foreground text-sm">{meal.calories}</span>
                        <span className="text-[10px] uppercase">kcal</span>
                    </div>
                    <div suppressHydrationWarning className="flex gap-3">
                        <div suppressHydrationWarning className="text-center">
                            <span className="block font-bold text-emerald-600 dark:text-emerald-400">{meal.protein}g</span>
                            <span className="text-[10px]">Pro</span>
                        </div>
                        <div suppressHydrationWarning className="text-center">
                            <span className="block font-bold text-blue-600 dark:text-blue-400">{meal.carbs}g</span>
                            <span className="text-[10px]">Carb</span>
                        </div>
                        <div suppressHydrationWarning className="text-center">
                            <span className="block font-bold text-amber-600 dark:text-amber-400">{meal.fat}g</span>
                            <span className="text-[10px]">Fat</span>
                        </div>
                        {meal.cost !== undefined && (
                            <div suppressHydrationWarning className="text-center">
                                <span className="block font-bold text-green-600 dark:text-green-400">${meal.cost.toFixed(2)}</span>
                                <span className="text-[10px]">Cost</span>
                            </div>
                        )}
                    </div>
                </div>

                <div suppressHydrationWarning className="flex gap-2 mt-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleGenerateRecipe}
                        className="flex-1 text-xs h-8 group-hover:border-primary/50 transition-colors"
                        title="Generate Recipe"
                    >
                        <ChefHat className="w-3.5 h-3.5 mr-1.5" />
                        Recipe
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsGroceryModalOpen(true)}
                        className="flex-1 text-xs h-8 group-hover:border-primary/50 transition-colors"
                        title="Grocery List"
                    >
                        <ShoppingBasket className="w-3.5 h-3.5 mr-1.5" />
                        Grocery
                    </Button>
                </div>
            </CardContent>

            <RecipeModal
                isOpen={isRecipeModalOpen}
                onClose={() => setIsRecipeModalOpen(false)}
                recipe={recipe}
                isLoading={isLoadingRecipe}
                error={error}
            />

            <GroceryListModal
                isOpen={isGroceryModalOpen}
                onClose={() => setIsGroceryModalOpen(false)}
                plan={singleMealPlan}
            />
        </Card>
    );
}
