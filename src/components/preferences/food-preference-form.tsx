'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2, Check, Plus, X, ChevronsRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

const CUISINES = [
    'Italian', 'Mexican', 'Indian', 'Chinese', 'Mediterranean',
    'Japanese', 'Thai', 'American', 'French', 'Greek', 'Korean', 'Middle Eastern'
];

const DIETARY_TYPES = [
    { id: 'Vegetarian', title: 'Vegetarian', description: 'No meat, poultry, or seafood.' },
    { id: 'Non-Vegetarian', title: 'Non-Vegetarian', description: 'Includes meat and animal products.' },
    { id: 'Vegan', title: 'Vegan', description: 'No animal products whatsoever.' },
];



export function FoodPreferenceForm() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    // Form State
    const [dietaryType, setDietaryType] = useState<string>('Non-Vegetarian');
    const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
    const [budget, setBudget] = useState<string>('15');
    const [budgetPeriod, setBudgetPeriod] = useState<'Day' | 'Week'>('Day');
    const [dislikedFoods, setDislikedFoods] = useState<string[]>([]);
    const [newDislike, setNewDislike] = useState('');

    const toggleCuisine = (cuisine: string) => {
        setSelectedCuisines(prev =>
            prev.includes(cuisine) ? prev.filter(c => c !== cuisine) : [...prev, cuisine]
        );
    };

    const addDislike = () => {
        if (newDislike.trim() && !dislikedFoods.includes(newDislike.trim())) {
            setDislikedFoods([...dislikedFoods, newDislike.trim()]);
            setNewDislike('');
        }
    };

    const removeDislike = (item: string) => {
        setDislikedFoods(prev => prev.filter(i => i !== item));
    };

    const handleSubmit = async () => {
        setIsLoading(true);
        try {
            let finalBudget = parseFloat(budget);
            if (isNaN(finalBudget) || finalBudget <= 0) {
                throw new Error("Please enter a valid budget amount.");
            }
            if (budgetPeriod === 'Week') {
                finalBudget = finalBudget / 7;
            }

            const res = await fetch('/api/user/preferences', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    dietaryType,
                    cuisinePreferences: selectedCuisines,
                    budget: finalBudget,
                    dislikedFoods
                }),
            });

            if (!res.ok) {
                const error = await res.json();
                throw new Error(error.error || 'Failed to save preferences');
            }

            router.push('/dashboard');
        } catch (error: any) {
            console.error(error);
            alert(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-3xl mx-auto shadow-lg border-primary/10">
            <CardHeader>
                <CardTitle className="text-2xl">Food Preferences</CardTitle>
                <CardDescription>Help us tailor your meal plans to your taste.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                {/* Dietary Type */}
                <div suppressHydrationWarning className="space-y-4">
                    <Label className="text-lg font-semibold">Dietary Preference</Label>
                    <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {DIETARY_TYPES.map((type) => (
                            <div suppressHydrationWarning key={type.id}
                                onClick={() => setDietaryType(type.id)}
                                className={`p-4 border rounded-xl cursor-pointer transition-all hover:border-primary ${dietaryType === type.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'bg-card'
                                    }`}
                            >
                                <div suppressHydrationWarning className="flex justify-between items-start">
                                    <h3 className="font-semibold">{type.title}</h3>
                                    {dietaryType === type.id && <Check className="w-4 h-4 text-primary" />}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cuisines */}
                <div suppressHydrationWarning className="space-y-4">
                    <Label className="text-lg font-semibold">Favorite Cuisines</Label>
                    <div suppressHydrationWarning className="flex flex-wrap gap-2">
                        {CUISINES.map((cuisine) => (
                            <Badge
                                key={cuisine}
                                variant={selectedCuisines.includes(cuisine) ? "default" : "outline"}
                                className={`cursor-pointer px-3 py-1 text-sm ${selectedCuisines.includes(cuisine) ? 'hover:bg-primary/90' : 'hover:bg-muted'
                                    }`}
                                onClick={() => toggleCuisine(cuisine)}
                            >
                                {cuisine}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Budget */}
                <div suppressHydrationWarning className="space-y-4">
                    <Label className="text-lg font-semibold">Budget Limit</Label>
                    <div className="flex gap-4 items-center">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                            <Input
                                type="number"
                                min="1"
                                step="0.5"
                                placeholder="Amount"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                className="pl-8"
                            />
                        </div>
                        <div className="flex bg-muted p-1 rounded-lg">
                            <button
                                type="button"
                                onClick={() => setBudgetPeriod('Day')}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${budgetPeriod === 'Day' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Per Day
                            </button>
                            <button
                                type="button"
                                onClick={() => setBudgetPeriod('Week')}
                                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${budgetPeriod === 'Week' ? 'bg-background shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                            >
                                Per Week
                            </button>
                        </div>
                    </div>
                </div>

                {/* Dislikes */}
                <div suppressHydrationWarning className="space-y-4">
                    <Label className="text-lg font-semibold">Disliked Foods / Allergens</Label>
                    <div suppressHydrationWarning className="flex gap-2">
                        <Input
                            placeholder="Type a food (e.g., Mushrooms, Olives)..."
                            value={newDislike}
                            onChange={(e) => setNewDislike(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addDislike()}
                        />
                        <Button onClick={addDislike} size="icon" variant="secondary">
                            <Plus className="w-4 h-4" />
                        </Button>
                    </div>
                    <div suppressHydrationWarning className="flex flex-wrap gap-2 mt-2">
                        {dislikedFoods.map((item) => (
                            <Badge key={item} variant="secondary" className="px-3 py-1 text-sm flex items-center gap-1">
                                {item}
                                <X
                                    className="w-3 h-3 cursor-pointer hover:text-destructive"
                                    onClick={() => removeDislike(item)}
                                />
                            </Badge>
                        ))}
                    </div>
                </div>

            </CardContent>
            <CardFooter>
                <Button
                    className="w-full text-lg"
                    size="lg"
                    onClick={handleSubmit}
                    disabled={isLoading}
                >
                    {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : 'Save Preferences'}
                </Button>
            </CardFooter>
        </Card>
    );
}
