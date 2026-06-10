'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Meal {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    cuisine: string;
}

interface ReplaceMealModalProps {
    isOpen: boolean;
    onClose: () => void;
    meal: Meal | null;
    onReplace: (newMeal: Meal) => void;
}

export function ReplaceMealModal({ isOpen, onClose, meal, onReplace }: ReplaceMealModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [replacement, setReplacement] = useState<Meal | null>(null);

    const handleReplace = async () => {
        if (!meal) return;
        setIsLoading(true);
        setReplacement(null);
        try {
            const res = await fetch('/api/meal-plan/replace', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentMeal: meal }),
            });
            const data = await res.json();
            if (res.ok) {
                setReplacement(data.replacement);
            } else {
                console.error(data.error);
                // Ideally show toast error here
            }
        } catch (error) {
            console.error('Failed to replace meal:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const confirmReplacement = () => {
        if (replacement) {
            onReplace(replacement);
            onClose();
            setReplacement(null);
        }
    };

    if (!meal) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Replace Meal</DialogTitle>
                    <DialogDescription>
                        Don't like <strong>{meal.name}</strong>? Generate a curated alternative.
                    </DialogDescription>
                </DialogHeader>

                <div suppressHydrationWarning className="space-y-4 py-4">
                    {/* Current Meal */}
                    <div suppressHydrationWarning className="p-4 rounded-lg border bg-muted/50 opacity-50">
                        <div suppressHydrationWarning className="text-sm font-medium text-muted-foreground mb-1">Current Option</div>
                        <div suppressHydrationWarning className="font-semibold">{meal.name}</div>
                        <div suppressHydrationWarning className="flex gap-2 mt-2 text-xs text-muted-foreground">
                            <Badge variant="outline">{meal.calories} kcal</Badge>
                            <Badge variant="outline">{meal.cuisine}</Badge>
                        </div>
                    </div>

                    {/* Replacement Result */}
                    {replacement && (
                        <div suppressHydrationWarning className="p-4 rounded-lg border border-primary/50 bg-primary/5">
                            <div suppressHydrationWarning className="text-sm font-medium text-foreground mb-1 flex items-center gap-2">
                                <RefreshCw className="w-3 h-3 text-primary" /> New Suggestion
                            </div>
                            <div suppressHydrationWarning className="font-semibold text-lg">{replacement.name}</div>
                            <div suppressHydrationWarning className="flex gap-2 mt-2 text-xs">
                                <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">
                                    {replacement.calories} kcal
                                </Badge>
                                <Badge variant="secondary">{replacement.cuisine}</Badge>
                            </div>
                            <div suppressHydrationWarning className="grid grid-cols-3 gap-2 mt-3 text-xs text-muted-foreground">
                                <div suppressHydrationWarning className="text-center">PRO: {replacement.protein}g</div>
                                <div suppressHydrationWarning className="text-center">CARB: {replacement.carbs}g</div>
                                <div suppressHydrationWarning className="text-center">FAT: {replacement.fat}g</div>
                            </div>
                        </div>
                    )}
                </div>

                <DialogFooter className="flex-col sm:flex-row gap-2">
                    {!replacement ? (
                        <Button onClick={handleReplace} disabled={isLoading} className="w-full sm:w-auto">
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding Alternative...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="mr-2 h-4 w-4" /> Suggest Alternative
                                </>
                            )}
                        </Button>
                    ) : (
                        <div suppressHydrationWarning className="flex gap-2 w-full justify-end">
                            <Button variant="ghost" onClick={() => setReplacement(null)}>Retry</Button>
                            <Button onClick={confirmReplacement}>Accept Replacement</Button>
                        </div>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
