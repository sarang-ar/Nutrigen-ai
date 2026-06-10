'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Zap, Sparkles, Save, Download, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { WeeklyCalendar } from '@/components/dashboard/meal-planner/weekly-calendar';
import { GroceryListModal } from '@/components/dashboard/meal-planner/grocery-list-modal';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Meal {
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    cuisine: string;
    category?: string;
    dietaryType?: string;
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
}

interface WeeklyPlan {
    week: DailyPlan[];
    insights: {
        analysis: string;
        tips: string[];
    };
}

export default function MealPlannerPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [plan, setPlan] = useState<WeeklyPlan | null>(null);
    const [planName, setPlanName] = useState('');
    const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
    const [isGroceryModalOpen, setIsGroceryModalOpen] = useState(false);
    const [planType, setPlanType] = useState<'weekly' | 'daily'>('weekly');
    const [dietType, setDietType] = useState<string>('Balanced');
    const [cuisine, setCuisine] = useState<string>('Any');
    const planRef = useRef<HTMLDivElement>(null);

    const generatePlan = async () => {
        setIsLoading(true);
        setPlan(null);
        try {
            const res = await fetch('/api/meal-plan/weekly/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    preferences: {
                        duration: planType === 'daily' ? '1-day' : '7-days',
                        dietType,
                        cuisine
                    }
                })
            });
            const data = await res.json();
            if (res.ok) {
                setPlan(data);
                setPlanName(`${planType === 'daily' ? 'Daily' : 'Weekly'} Plan ${new Date().toLocaleDateString()}`);
            } else {
                alert(data.error || 'Failed to generate plan');
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    const savePlan = async () => {
        if (!plan) return;
        setIsSaving(true);
        try {
            const res = await fetch('/api/meal-plans/weekly', { // Updated endpoint
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    plan: { week: plan.week },
                    insights: plan.insights,
                    name: planName
                })
            });

            if (res.ok) {
                router.push('/dashboard/plans');
                router.refresh();
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to save plan');
            }
        } catch (error) {
            console.error('Failed to save plan:', error);
            alert('Failed to save plan');
        } finally {
            setIsSaving(false);
            setIsSaveDialogOpen(false);
        }
    };

    const downloadPDF = async () => {
        if (!planRef.current || !plan) return;

        try {
            const canvas = await html2canvas(planRef.current, {
                scale: 2,
                logging: false,
                useCORS: true,
                windowWidth: 1200 // Ensure wide capture
            } as any);

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'landscape', // Landscape for weekly view
                unit: 'mm',
                format: 'a4'
            });

            const imgWidth = 297; // A4 Landscape width
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save(`${planName || 'Weekly-Meal-Plan'}.pdf`);
        } catch (error) {
            console.error('PDF generation failed:', error);
            alert('Failed to generate PDF');
        }
    };

    const handleUpdateMeal = (dayIndex: number, mealType: string, newMeal: Meal) => {
        if (!plan) return;

        const newWeek = [...plan.week];
        const day = { ...newWeek[dayIndex] };

        // Calculate macro differences
        const oldMeal = day.meals[mealType as keyof typeof day.meals];
        const calorieDiff = newMeal.calories - oldMeal.calories;
        const proteinDiff = newMeal.protein - oldMeal.protein;
        const carbsDiff = newMeal.carbs - oldMeal.carbs;
        const fatDiff = newMeal.fat - oldMeal.fat;

        // Update meal
        day.meals = {
            ...day.meals,
            [mealType]: newMeal
        };

        // Update totals
        day.totalCalories += calorieDiff;
        day.totalProtein += proteinDiff;
        day.totalCarbs += carbsDiff;
        day.totalFat += fatDiff;

        newWeek[dayIndex] = day;

        setPlan({
            ...plan,
            week: newWeek
        });
    };

    return (
        <div suppressHydrationWarning className="space-y-8 max-w-7xl mx-auto py-8 px-4">
            <div suppressHydrationWarning className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div suppressHydrationWarning>
                    <h1 className="text-3xl font-heading font-bold flex items-center gap-2">
                        <Zap className="text-yellow-500 fill-yellow-500 w-8 h-8" />
                        AI {planType === 'daily' ? 'Daily' : 'Weekly'} Planner
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Generate a complete meal plan optimized for your goals.
                    </p>
                </div>
                <div suppressHydrationWarning className="flex flex-wrap gap-2 w-full md:w-auto items-center">
                    <div suppressHydrationWarning className="bg-muted p-1 rounded-lg flex text-sm">
                        <button
                            onClick={() => setPlanType('daily')}
                            className={`px-3 py-1.5 rounded-md transition-all ${planType === 'daily' ? 'bg-background shadow-sm text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Daily
                        </button>
                        <button
                            onClick={() => setPlanType('weekly')}
                            className={`px-3 py-1.5 rounded-md transition-all ${planType === 'weekly' ? 'bg-background shadow-sm text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            Weekly
                        </button>
                    </div>

                    <div suppressHydrationWarning className="flex gap-2">
                        <Select value={dietType} onValueChange={setDietType}>
                            <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="Diet Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Balanced">Balanced</SelectItem>
                                <SelectItem value="Low Carb">Low Carb</SelectItem>
                                <SelectItem value="Keto">Keto</SelectItem>
                                <SelectItem value="Vegan">Vegan</SelectItem>
                                <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                                <SelectItem value="High Protein">High Protein</SelectItem>
                                <SelectItem value="Paleo">Paleo</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={cuisine} onValueChange={setCuisine}>
                            <SelectTrigger className="w-[140px]">
                                <SelectValue placeholder="Cuisine" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Any">Any Cuisine</SelectItem>
                                <SelectItem value="Italian">Italian</SelectItem>
                                <SelectItem value="Mexican">Mexican</SelectItem>
                                <SelectItem value="Asian">Asian</SelectItem>
                                <SelectItem value="Mediterranean">Mediterranean</SelectItem>
                                <SelectItem value="American">American</SelectItem>
                                <SelectItem value="Indian">Indian</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {plan && (
                        <>
                            <Button variant="outline" onClick={downloadPDF} className="flex-1 md:flex-none">
                                <Download className="mr-2 h-4 w-4" />
                                Export PDF
                            </Button>
                            <Button variant="outline" onClick={() => setIsGroceryModalOpen(true)} className="flex-1 md:flex-none">
                                <Utensils className="mr-2 h-4 w-4" />
                                Grocery List
                            </Button>
                            <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" className="flex-1 md:flex-none">
                                        <Save className="mr-2 h-4 w-4" />
                                        Save {planType === 'daily' ? 'Day' : 'Week'}
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Save {planType === 'daily' ? 'Daily' : 'Weekly'} Plan</DialogTitle>
                                        <DialogDescription>
                                            Give your meal plan a name.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div suppressHydrationWarning className="grid gap-4 py-4">
                                        <div suppressHydrationWarning className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="name" className="text-right">
                                                Name
                                            </Label>
                                            <Input
                                                id="name"
                                                value={planName}
                                                onChange={(e) => setPlanName(e.target.value)}
                                                className="col-span-3"
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={savePlan} disabled={isSaving}>
                                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Save
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </>
                    )}
                    <Button size="lg" onClick={generatePlan} disabled={isLoading} className="flex-1 md:flex-none">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Planning Week...
                            </>
                        ) : (
                            <>
                                <Sparkles className="mr-2 h-5 w-5" />
                                Generate {planType === 'daily' ? 'Day' : 'Week'}
                            </>
                        )}
                    </Button>
                </div>
            </div>



            {
                isLoading && (
                    <div suppressHydrationWarning className="py-20 text-center">
                        <div suppressHydrationWarning className="relative w-24 h-24 mx-auto mb-8">
                            <motion.div suppressHydrationWarning
                                className="absolute inset-0 border-4 border-primary/30 rounded-full"
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            />
                            <motion.div suppressHydrationWarning
                                className="absolute inset-2 border-4 border-t-primary rounded-full"
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            />
                            <Utensils className="absolute inset-0 m-auto w-10 h-10 text-primary" />
                        </div>
                        <h2 className="text-xl font-semibold mb-2">Architecting Your Week...</h2>
                        <p className="text-muted-foreground max-w-md mx-auto">
                            Balancing macros, variety, and flavor across 7 days.
                        </p>
                    </div>
                )
            }

            {
                !isLoading && !plan && (
                    <div suppressHydrationWarning className="py-20 text-center border-2 border-dashed rounded-xl bg-muted/50">
                        <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                        <h2 className="text-lg font-semibold mb-1">Ready to Plan Your Week</h2>
                        <p className="text-muted-foreground max-w-sm mx-auto">
                            Click "Generate Week" to create a full 7-day schedule tailored to you.
                        </p>
                    </div>
                )
            }

            {
                !isLoading && plan && (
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
                                    {planType === 'daily' ? 'Daily' : 'Weekly'} Insights
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <p className="text-lg font-medium leading-relaxed italic text-muted-foreground border-l-4 border-primary/30 pl-4">
                                    "{plan.insights.analysis}"
                                </p>
                                <div suppressHydrationWarning className="flex flex-wrap gap-2">
                                    {plan.insights.tips.map((tip, i) => (
                                        <Badge key={i} variant="secondary" className="px-3 py-1.5 text-sm">
                                            💡 {tip}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Weekly Calendar */}
                        <WeeklyCalendar weekPlan={plan.week} onUpdateMeal={handleUpdateMeal} />

                    </motion.div>
                )
            }

            <GroceryListModal
                isOpen={isGroceryModalOpen}
                onClose={() => setIsGroceryModalOpen(false)}
                plan={plan}
            />
        </div >
    );
}
