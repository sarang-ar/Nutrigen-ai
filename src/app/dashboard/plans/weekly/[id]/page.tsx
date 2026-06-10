'use client';

import { useState, useEffect, use, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, Calendar, Sparkles, Download, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { WeeklyCalendar } from '@/components/dashboard/meal-planner/weekly-calendar';
import { GroceryListModal } from '@/components/dashboard/meal-planner/grocery-list-modal';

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

interface WeeklyMealPlan {
    _id: string;
    name: string;
    createdAt: string;
    week: DailyPlan[];
    insights: {
        analysis: string;
        tips: string[];
    };
}

export default function WeeklyMealPlanDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [mealPlan, setMealPlan] = useState<WeeklyMealPlan | null>(null);
    const [isGroceryModalOpen, setIsGroceryModalOpen] = useState(false);
    const planRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const res = await fetch(`/api/meal-plans/weekly/${id}`);
                if (res.ok) {
                    const data = await res.json();
                    setMealPlan(data);
                } else {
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
                orientation: 'landscape', // Landscape for weekly view
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 297;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`${mealPlan.name || 'Weekly-Meal-Plan'}.pdf`);
        } catch (error) {
            console.error('PDF generation failed:', error);
            alert('Failed to generate PDF');
        }
    };

    if (isLoading) {
        return (
            <div suppressHydrationWarning
                className="flex justify-center items-center py-20 min-h-[50vh]"
            >
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!mealPlan) {
        return null;
    }

    return (
        <div suppressHydrationWarning className="space-y-8 max-w-7xl mx-auto py-8 px-4">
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
                                <Badge variant="secondary" className="ml-2">Weekly Plan</Badge>
                            </div>
                        </div>
                        <div suppressHydrationWarning className="flex gap-2 w-full md:w-auto">
                            <Button variant="outline" onClick={() => setIsGroceryModalOpen(true)} className="flex-1 md:flex-none">
                                <Utensils className="mr-2 h-4 w-4" />
                                Grocery List
                            </Button>
                            <Button variant="outline" onClick={downloadPDF} className="flex-1 md:flex-none">
                                <Download className="mr-2 h-4 w-4" />
                                Export PDF
                            </Button>
                        </div>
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
                            Weekly Insights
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

                {/* Weekly Calendar View */}
                <div suppressHydrationWarning className="space-y-4">
                    <h2 className="text-xl font-semibold">Weekly Schedule</h2>
                    <WeeklyCalendar
                        weekPlan={mealPlan.week}
                        // Read-only view, so update is no-op or handled if we want editing later
                        onUpdateMeal={() => { }}
                    />
                </div>
            </motion.div>

            <GroceryListModal
                isOpen={isGroceryModalOpen}
                onClose={() => setIsGroceryModalOpen(false)}
                plan={mealPlan}
            />
        </div>
    );
}
