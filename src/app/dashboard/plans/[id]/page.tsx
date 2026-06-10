'use client';

import { useState, useEffect, use, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, Calendar, Sparkles, Coffee, Sun, Moon, Apple, Utensils, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MacroChart } from '@/components/dashboard/charts/macro-chart';
import { CalorieDistChart } from '@/components/dashboard/charts/calorie-dist-chart';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Meal {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    category: string;
    dietaryType: string;
    cuisine: string;
    cost?: number;
}

interface MealPlan {
    _id: string;
    name: string;
    createdAt: string;
    plan: {
        breakfast: Meal;
        lunch: Meal;
        dinner: Meal;
        snack: Meal;
        totalCalories: number;
        totalCost?: number;
    };
    insights: {
        analysis: string;
        tips: string[];
    };
}

export default function MealPlanDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
    const planRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const res = await fetch(`/api/meal-plans/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setMealPlan(data);
                } else {
                    // Handle error, maybe redirect
                    router.push('/dashboard/plans');
                }
            } catch (error) {
                console.error('Failed to fetch meal plan:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPlan();
    }, [id, router]);

    const downloadPDF = async () => {
        if (!planRef.current || !mealPlan) return;

        try {
            const canvas = await html2canvas(planRef.current, {
                scale: 2,
                logging: false,
                useCORS: true
            } as any);

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`${mealPlan.name || 'Meal-Plan'}.pdf`);
        } catch (error) {
            console.error('PDF generation failed:', error);
            alert('Failed to generate PDF');
        }
    };

    const getMealIcon = (title: string) => {
        switch (title.toLowerCase()) {
            case 'breakfast': return <Coffee className="h-5 w-5 text-orange-500" />;
            case 'lunch': return <Sun className="h-5 w-5 text-yellow-500" />;
            case 'dinner': return <Moon className="h-5 w-5 text-indigo-500" />;
            case 'snack': return <Apple className="h-5 w-5 text-red-500" />;
            default: return <Utensils className="h-5 w-5 text-primary" />;
        }
    };

    const MealCard = ({ title, meal }: { title: string, meal: Meal }) => (
        <Card className="h-full border-l-4 border-l-primary hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
                <div suppressHydrationWarning className="flex justify-between items-start">
                    <div suppressHydrationWarning className="flex items-center gap-2">
                        <div suppressHydrationWarning className="p-2 bg-muted rounded-full">
                            {getMealIcon(title)}
                        </div>
                        <CardTitle className="text-lg">{title}</CardTitle>
                    </div>
                    <Badge variant="secondary" className="font-medium">{meal.cuisine}</Badge>
                </div>
                <CardDescription className="font-medium text-foreground text-base pt-1">{meal.name}</CardDescription>
            </CardHeader>
            <CardContent>
                <div suppressHydrationWarning className={`grid ${meal.cost !== undefined ? 'grid-cols-5' : 'grid-cols-4'} gap-2 text-xs text-muted-foreground mt-2`}>
                    <div suppressHydrationWarning className="text-center p-2 bg-muted/50 rounded-lg">
                        <span className="block font-bold text-foreground text-sm">{meal.calories}</span>
                        kcal
                    </div>
                    <div suppressHydrationWarning className="text-center p-2 bg-emerald-500/10 rounded-lg">
                        <span className="block font-bold text-emerald-700 dark:text-emerald-400 text-sm">{meal.protein}g</span>
                        Pro
                    </div>
                    <div suppressHydrationWarning className="text-center p-2 bg-blue-500/10 rounded-lg">
                        <span className="block font-bold text-blue-700 dark:text-blue-400 text-sm">{meal.carbs}g</span>
                        Carb
                    </div>
                    <div suppressHydrationWarning className="text-center p-2 bg-amber-500/10 rounded-lg">
                        <span className="block font-bold text-amber-700 dark:text-amber-400 text-sm">{meal.fat}g</span>
                        Fat
                    </div>
                    {meal.cost !== undefined && (
                        <div suppressHydrationWarning className="text-center p-2 bg-green-500/10 rounded-lg">
                            <span className="block font-bold text-green-700 dark:text-green-400 text-sm">${meal.cost.toFixed(2)}</span>
                            Cost
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );

    if (isLoading) {
        return (
            <div suppressHydrationWarning className="flex justify-center items-center py-20 min-h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!mealPlan) {
        return null; // Or some 404 state
    }

    return (
        <div suppressHydrationWarning className="space-y-8 max-w-6xl mx-auto py-8 px-4">
            <div suppressHydrationWarning className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div suppressHydrationWarning className="w-full">
                    <Button variant="ghost" className="mb-2 pl-0 hover:pl-0 hover:bg-transparent text-muted-foreground hover:text-foreground" onClick={() => router.back()}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Plans
                    </Button>
                    <div suppressHydrationWarning className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 w-full">
                        <div suppressHydrationWarning>
                            <h1 className="text-3xl font-heading font-bold flex items-center gap-2">
                                {mealPlan.name}
                            </h1>
                            <div suppressHydrationWarning className="flex items-center gap-2 text-muted-foreground mt-1">
                                <Calendar className="h-4 w-4" />
                                <span>Created on {new Date(mealPlan.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                        <Button variant="outline" onClick={downloadPDF} className="flex-1 md:flex-none">
                            <Download className="mr-2 h-4 w-4" />
                            Export PDF
                        </Button>
                    </div>
                </div>
            </div>

            <motion.div suppressHydrationWarning
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
                ref={planRef}
            >
                {/* Insights Section */}
                <Card className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20 overflow-hidden relative">
                    <div suppressHydrationWarning className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                            <Sparkles className="w-5 h-5 text-primary" />
                            AI Health Insights
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <p className="text-lg font-medium leading-relaxed italic text-muted-foreground border-l-4 border-primary/30 pl-4">
                            "{mealPlan.insights.analysis}"
                        </p>
                        <div suppressHydrationWarning className="flex flex-wrap gap-2">
                            {mealPlan.insights.tips.map((tip, i) => (
                                <Badge key={i} variant="secondary" className="px-3 py-1.5 text-sm">
                                    💡 {tip}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Summary & Charts */}
                <div suppressHydrationWarning className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                    {/* Daily Stats */}
                    <Card className="md:col-span-1 shadow-sm h-full">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base font-medium">Daily Totals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div suppressHydrationWarning className="text-center p-4 bg-primary/5 rounded-xl">
                                <div suppressHydrationWarning className="text-4xl font-bold text-primary">{mealPlan.plan.totalCalories}</div>
                                <div suppressHydrationWarning className="text-sm text-muted-foreground font-medium uppercase tracking-wider mt-1">Calories</div>
                            </div>
                            {mealPlan.plan.totalCost !== undefined && (
                            <div suppressHydrationWarning className="text-center p-4 bg-green-500/10 rounded-xl mt-2">
                                <div suppressHydrationWarning className="text-4xl font-bold text-green-600">${mealPlan.plan.totalCost.toFixed(2)}</div>
                                <div suppressHydrationWarning className="text-sm text-green-700 font-medium uppercase tracking-wider mt-1">Total Cost</div>
                            </div>
                            )}
                            <div suppressHydrationWarning className="grid grid-cols-3 gap-2">
                                <div suppressHydrationWarning className="text-center p-2 bg-muted/50 rounded-lg">
                                    <div suppressHydrationWarning className="text-lg font-bold">{mealPlan.plan.breakfast.protein + mealPlan.plan.lunch.protein + mealPlan.plan.dinner.protein + mealPlan.plan.snack.protein}g</div>
                                    <div suppressHydrationWarning className="text-xs text-muted-foreground">Protein</div>
                                </div>
                                <div suppressHydrationWarning className="text-center p-2 bg-muted/50 rounded-lg">
                                    <div suppressHydrationWarning className="text-lg font-bold">{mealPlan.plan.breakfast.carbs + mealPlan.plan.lunch.carbs + mealPlan.plan.dinner.carbs + mealPlan.plan.snack.carbs}g</div>
                                    <div suppressHydrationWarning className="text-xs text-muted-foreground">Carbs</div>
                                </div>
                                <div suppressHydrationWarning className="text-center p-2 bg-muted/50 rounded-lg">
                                    <div suppressHydrationWarning className="text-lg font-bold">{mealPlan.plan.breakfast.fat + mealPlan.plan.lunch.fat + mealPlan.plan.dinner.fat + mealPlan.plan.snack.fat}g</div>
                                    <div suppressHydrationWarning className="text-xs text-muted-foreground">Fat</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Macro Chart */}
                    <div suppressHydrationWarning className="md:col-span-1 h-full">
                        <MacroChart
                            protein={mealPlan.plan.breakfast.protein + mealPlan.plan.lunch.protein + mealPlan.plan.dinner.protein + mealPlan.plan.snack.protein}
                            carbs={mealPlan.plan.breakfast.carbs + mealPlan.plan.lunch.carbs + mealPlan.plan.dinner.carbs + mealPlan.plan.snack.carbs}
                            fats={mealPlan.plan.breakfast.fat + mealPlan.plan.lunch.fat + mealPlan.plan.dinner.fat + mealPlan.plan.snack.fat}
                        />
                    </div>

                    {/* Calorie Distribution Chart */}
                    <div suppressHydrationWarning className="md:col-span-1 h-full">
                        <CalorieDistChart
                            breakfast={mealPlan.plan.breakfast.calories}
                            lunch={mealPlan.plan.lunch.calories}
                            dinner={mealPlan.plan.dinner.calories}
                            snack={mealPlan.plan.snack.calories}
                        />
                    </div>
                </div>

                {/* Meal Grid */}
                <div suppressHydrationWarning className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MealCard title="Breakfast" meal={mealPlan.plan.breakfast} />
                    <MealCard title="Lunch" meal={mealPlan.plan.lunch} />
                    <MealCard title="Snack" meal={mealPlan.plan.snack} />
                    <MealCard title="Dinner" meal={mealPlan.plan.dinner} />
                </div>
            </motion.div>
        </div>
    );
}
