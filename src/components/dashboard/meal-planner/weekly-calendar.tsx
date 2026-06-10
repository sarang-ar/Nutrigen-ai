'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../../ui/tabs';
import { RefreshCw, Utensils, Coffee, Sun, Moon, Apple } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReplaceMealModal } from './replace-meal-modal';
import { MealCard } from './meal-card';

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

interface DailyPlan {
    day: string;
    meals: {
        breakfast: Meal;
        lunch: Meal;
        dinner: Meal;
        snack: Meal;
    };
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    totalCost?: number;
}

interface WeeklyCalendarProps {
    weekPlan: DailyPlan[];
    onUpdateMeal: (dayIndex: number, mealType: string, newMeal: Meal) => void;
}

export function WeeklyCalendar({ weekPlan, onUpdateMeal }: WeeklyCalendarProps) {
    const [selectedDay, setSelectedDay] = useState(weekPlan[0]?.day || 'Monday');
    const [replaceModalState, setReplaceModalState] = useState<{
        isOpen: boolean;
        dayIndex: number;
        mealType: string;
        meal: Meal | null;
    }>({
        isOpen: false,
        dayIndex: 0,
        mealType: 'breakfast',
        meal: null,
    });

    const openReplaceModal = (dayIndex: number, mealType: string, meal: Meal) => {
        setReplaceModalState({
            isOpen: true,
            dayIndex,
            mealType,
            meal,
        });
    };

    const closeReplaceModal = () => {
        setReplaceModalState(prev => ({ ...prev, isOpen: false }));
    };

    const handleMealReplaced = (newMeal: Meal) => {
        onUpdateMeal(replaceModalState.dayIndex, replaceModalState.mealType, newMeal);
    };


    if (!weekPlan || weekPlan.length === 0) return <div suppressHydrationWarning >No plan to display</div>;

    const currentDayPlan = weekPlan.find(d => d.day === selectedDay) || weekPlan[0];

    return (
        <div suppressHydrationWarning className="space-y-6">
            <div suppressHydrationWarning className="flex flex-col gap-4">
                <div suppressHydrationWarning className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
                    <Tabs value={selectedDay} onValueChange={setSelectedDay} className="w-full min-w-max">
                        <TabsList className="h-auto p-1.5 bg-muted/30 border rounded-xl inline-flex w-full justify-between gap-2">
                            {weekPlan.map((day) => (
                                <TabsTrigger
                                    key={day.day}
                                    value={day.day}
                                    className="flex-1 px-3 py-3 rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm data-[state=active]:ring-1 ring-border transition-all flex flex-col items-center gap-1 group"
                                >
                                    <span className="font-semibold text-sm group-data-[state=active]:text-primary">{day.day.substring(0, 3)}</span>
                                    <span className="text-[10px] text-muted-foreground bg-muted group-data-[state=active]:bg-primary/10 group-data-[state=active]:text-primary px-1.5 py-0.5 rounded-full">{day.totalCalories} kcal</span>
                                    {day.totalCost !== undefined && (
                                        <span className="text-[10px] text-green-600 bg-green-500/10 px-1.5 py-0.5 rounded-full">${day.totalCost.toFixed(2)}</span>
                                    )}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div suppressHydrationWarning key={selectedDay}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        <MealCard title="Breakfast" meal={currentDayPlan.meals.breakfast} dayIndex={weekPlan.findIndex(d => d.day === selectedDay)} type="breakfast" onReplaceClick={openReplaceModal} />
                        <MealCard title="Lunch" meal={currentDayPlan.meals.lunch} dayIndex={weekPlan.findIndex(d => d.day === selectedDay)} type="lunch" onReplaceClick={openReplaceModal} />
                        <MealCard title="Snack" meal={currentDayPlan.meals.snack} dayIndex={weekPlan.findIndex(d => d.day === selectedDay)} type="snack" onReplaceClick={openReplaceModal} />
                        <MealCard title="Dinner" meal={currentDayPlan.meals.dinner} dayIndex={weekPlan.findIndex(d => d.day === selectedDay)} type="dinner" onReplaceClick={openReplaceModal} />
                    </motion.div>
                </AnimatePresence>
            </div>

            <ReplaceMealModal
                isOpen={replaceModalState.isOpen}
                onClose={closeReplaceModal}
                meal={replaceModalState.meal}
                onReplace={handleMealReplaced}
            />
        </div>
    );
}
