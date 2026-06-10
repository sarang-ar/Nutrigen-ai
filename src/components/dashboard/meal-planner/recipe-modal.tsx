'use client';

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "../../ui/separator";
import { Badge } from "@/components/ui/badge";
import { Printer, Clock, Users, Flame, ChefHat, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';
import { useReactToPrint } from 'react-to-print';

interface Recipe {
    name: string;
    description: string;
    prepTime: string;
    cookTime: string;
    servings: number;
    calories: number;
    macros: {
        protein: number;
        carbs: number;
        fat: number;
    };
    ingredients: { item: string; amount: string; notes?: string }[];
    instructions: string[];
    tips: string[];
}

interface RecipeModalProps {
    isOpen: boolean;
    onClose: () => void;
    recipe: Recipe | null;
    isLoading: boolean;
    error?: string | null;
}

export function RecipeModal({ isOpen, onClose, recipe, isLoading, error }: RecipeModalProps) {
    const printRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: recipe?.name || 'Recipe',
    });

    if (isLoading) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="sr-only">Generating Recipe</DialogTitle>
                    </DialogHeader>
                    <div suppressHydrationWarning className="flex flex-col items-center justify-center py-10 space-y-4">
                        <ChefHat className="w-12 h-12 text-primary animate-bounce" />
                        <h3 className="text-lg font-semibold">Chef AI is cooking...</h3>
                        <p className="text-center text-muted-foreground text-sm max-w-xs">
                            Generating a custom recipe tailored to your preferences.
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    if (error) {
        return (
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-destructive">Error Generating Recipe</DialogTitle>
                        <DialogDescription>
                            We encountered an issue while creating your recipe.
                        </DialogDescription>
                    </DialogHeader>
                    <div suppressHydrationWarning className="py-6 flex flex-col items-center text-center space-y-4">
                        <div suppressHydrationWarning className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                            <Flame className="w-6 h-6 text-destructive" />
                        </div>
                        <p className="text-sm text-muted-foreground px-4">{error}</p>
                        <Button onClick={onClose} variant="secondary">Close</Button>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }

    if (!recipe) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 overflow-hidden">
                <DialogHeader className="sr-only">
                    <DialogTitle>{recipe.name}</DialogTitle>
                </DialogHeader>
                <ScrollArea className="flex-1 overflow-y-auto">
                    <div suppressHydrationWarning ref={printRef} className="p-6 md:p-10 space-y-8 bg-background">
                        {/* Header */}
                        <div suppressHydrationWarning className="space-y-4 text-center">
                            <Badge variant="outline" className="mb-2 uppercase tracking-wider text-xs">AI Generated Recipe</Badge>
                            <h1 className="text-3xl md:text-4xl font-bold font-heading text-primary">{recipe.name}</h1>
                            <p className="text-muted-foreground italic max-w-lg mx-auto">{recipe.description}</p>

                            <div suppressHydrationWarning className="flex flex-wrap justify-center gap-4 md:gap-8 pt-4 text-sm font-medium text-muted-foreground">
                                <div suppressHydrationWarning className="flex items-center gap-1.5">
                                    <Clock className="w-4 h-4 text-primary" />
                                    <span>Prep: {recipe.prepTime}</span>
                                </div>
                                <div suppressHydrationWarning className="flex items-center gap-1.5">
                                    <Flame className="w-4 h-4 text-orange-500" />
                                    <span>Cook: {recipe.cookTime}</span>
                                </div>
                                <div suppressHydrationWarning className="flex items-center gap-1.5">
                                    <Users className="w-4 h-4 text-blue-500" />
                                    <span>Serves: {recipe.servings}</span>
                                </div>
                                <div suppressHydrationWarning className="flex items-center gap-1.5">
                                    <Badge variant="secondary" className="font-bold">{recipe.calories} kcal</Badge>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Macros */}
                        <div suppressHydrationWarning className="grid grid-cols-3 gap-4 text-center bg-muted/30 p-4 rounded-xl border border-border/50">
                            <div suppressHydrationWarning >
                                <div suppressHydrationWarning className="text-2xl font-bold text-emerald-600">{recipe.macros.protein}g</div>
                                <div suppressHydrationWarning className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Protein</div>
                            </div>
                            <div suppressHydrationWarning >
                                <div suppressHydrationWarning className="text-2xl font-bold text-blue-600">{recipe.macros.carbs}g</div>
                                <div suppressHydrationWarning className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Carbs</div>
                            </div>
                            <div suppressHydrationWarning >
                                <div suppressHydrationWarning className="text-2xl font-bold text-amber-600">{recipe.macros.fat}g</div>
                                <div suppressHydrationWarning className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Fat</div>
                            </div>
                        </div>

                        <div suppressHydrationWarning className="grid md:grid-cols-2 gap-8 md:gap-12">
                            {/* Ingredients */}
                            <div suppressHydrationWarning className="space-y-4">
                                <h3 className="text-xl font-bold flex items-center gap-2 border-b pb-2">
                                    <span className="bg-primary/10 p-1 rounded">🥕</span> Ingredients
                                </h3>
                                <ul className="space-y-3">
                                    {recipe.ingredients.map((ing, i) => (
                                        <li key={i} className="flex items-start gap-3 text-sm group">
                                            <div suppressHydrationWarning className="mt-0.5 w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                                            <div suppressHydrationWarning className="flex-1">
                                                <span className="font-semibold">{ing.amount}</span> {ing.item}
                                                {ing.notes && <span className="text-muted-foreground italic pl-1">({ing.notes})</span>}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Instructions */}
                            <div suppressHydrationWarning className="space-y-4">
                                <h3 className="text-xl font-bold flex items-center gap-2 border-b pb-2">
                                    <span className="bg-primary/10 p-1 rounded">👩‍🍳</span> Instructions
                                </h3>
                                <div suppressHydrationWarning className="space-y-6">
                                    {recipe.instructions.map((step, i) => (
                                        <div suppressHydrationWarning key={i} className="flex gap-4">
                                            <div suppressHydrationWarning className="flex-none flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mt-0.5">
                                                {i + 1}
                                            </div>
                                            <p className="text-sm leading-relaxed text-foreground/90">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Tips */}
                        {(recipe.tips && recipe.tips.length > 0) && (
                            <div suppressHydrationWarning className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-900/30 rounded-lg p-4 space-y-2">
                                <h4 className="font-semibold flex items-center gap-2 text-yellow-800 dark:text-yellow-600">
                                    <div suppressHydrationWarning className="w-5 h-5 rounded-full bg-yellow-100 flex items-center justify-center text-xs">💡</div>
                                    Chef's Tips
                                </h4>
                                <ul className="space-y-1 pl-9">
                                    {recipe.tips.map((tip, i) => (
                                        <li key={i} className="text-sm text-muted-foreground list-disc">{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                <div suppressHydrationWarning className="p-4 border-t bg-muted/20 flex items-center justify-between gap-4">
                    <Button variant="outline" onClick={onClose}>Close</Button>
                    <Button onClick={() => handlePrint()} className="gap-2">
                        <Printer className="w-4 h-4" /> Print Recipe
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
