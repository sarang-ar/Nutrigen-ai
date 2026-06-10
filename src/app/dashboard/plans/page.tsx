'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Loader2, Calendar, ChevronRight, Utensils, Trash2, Plus, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface MealPlanSummary {
    _id: string;
    name: string;
    createdAt: string;
    type: 'daily' | 'weekly';
    isWeeklyDaily?: boolean; // Flag to indicate a daily plan stored in weekly collection
    plan?: {
        totalCalories: number;
    };
    week?: any[];
}

export default function MealPlansListPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [plans, setPlans] = useState<MealPlanSummary[]>([]);

    const fetchPlans = async () => {
        try {
            const [dailyRes, weeklyRes] = await Promise.all([
                fetch('/api/meal-plans'),
                fetch('/api/meal-plans/weekly')
            ]);

            let allPlans: MealPlanSummary[] = [];

            if (dailyRes.ok) {
                const dailyData = await dailyRes.json();
                allPlans = [...allPlans, ...dailyData.map((p: any) => ({ ...p, type: 'daily' }))];
            }

            if (weeklyRes.ok) {
                const weeklyData = await weeklyRes.json();
                // Check if it's a "Daily" plan stored in weekly collection (1 day)
                const weeklyPlans = weeklyData.map((p: any) => {
                    const isDaily = p.week && p.week.length === 1;
                    return {
                        ...p,
                        type: isDaily ? 'daily' : 'weekly',
                        isWeeklyDaily: isDaily
                    };
                });
                allPlans = [...allPlans, ...weeklyPlans];
            }

            // Sort by createdAt desc
            allPlans.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

            setPlans(allPlans);
        } catch (error) {
            console.error('Failed to fetch plans:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    const handleDelete = async (id: string, type: 'daily' | 'weekly', isWeeklyDaily: boolean | undefined, e: React.MouseEvent) => {
        e.stopPropagation();
        e.preventDefault();

        // If it's a "daily" plan from weekly collection, use weekly endpoint
        const endpoint = (type === 'weekly' || isWeeklyDaily) ? `/api/meal-plans/weekly/${id}` : `/api/meal-plans/${id}`;

        try {
            const res = await fetch(endpoint, {
                method: 'DELETE',
            });
            if (res.ok) {
                setPlans((prev) => prev.filter((p) => p._id !== id));
            } else {
                console.error('Delete failed with status:', res.status);
                const data = await res.json();
                alert(data.error || 'Failed to delete plan');
            }
        } catch (error) {
            console.error('Failed to delete plan:', error);
            alert('Failed to delete plan');
        }
    };

    const handleCardClick = (id: string, type: 'daily' | 'weekly', isWeeklyDaily: boolean | undefined, e: React.MouseEvent) => {
        if (!e.defaultPrevented) {
            // If it's a "daily" plan from weekly collection, go to weekly details
            const route = (type === 'weekly' || isWeeklyDaily) ? `/dashboard/plans/weekly/${id}` : `/dashboard/plans/${id}`;
            router.push(route);
        }
    };

    return (
        <div suppressHydrationWarning className="space-y-8 max-w-6xl mx-auto py-8 px-4">
            <div suppressHydrationWarning className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div suppressHydrationWarning>
                    <h1 className="text-3xl font-heading font-bold flex items-center gap-2">
                        <Utensils className="h-8 w-8 text-primary" />
                        My Meal Plans
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        View and manage your saved daily and weekly diet plans.
                    </p>
                </div>
                <Link href="/dashboard/meal-planner">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create New Plan
                    </Button>
                </Link>
            </div>

            {isLoading ? (
                <div suppressHydrationWarning className="flex justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : plans.length === 0 ? (
                <Card className="text-center py-20 border-dashed bg-muted/30">
                    <CardContent>
                        <Utensils className="h-12 w-12 mx-auto text-muted-foreground opacity-50 mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No Meal Plans Yet</h3>
                        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                            You haven't saved any meal plans. Generate a new diet plan to get started.
                        </p>
                        <Link href="/dashboard/meal-planner">
                            <Button>Generate Plan</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {plans.map((plan) => (
                        <motion.div suppressHydrationWarning
                            key={plan._id}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Card
                                className="h-full hover:border-primary/50 transition-all cursor-pointer group relative overflow-hidden"
                                onClick={(e) => handleCardClick(plan._id, plan.type, plan.isWeeklyDaily, e)}
                            >
                                <div suppressHydrationWarning className={`absolute top-0 left-0 w-1 h-full ${plan.type === 'weekly' ? 'bg-purple-500' : 'bg-primary'}`} />

                                <div suppressHydrationWarning className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-8 w-8 hover:text-destructive bg-background/80 backdrop-blur-sm"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete Meal Plan?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete "{plan.name}".
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={(e) => handleDelete(plan._id, plan.type, plan.isWeeklyDaily, e)}
                                                    className="bg-destructive hover:bg-destructive/90"
                                                >
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                                <CardHeader className="pb-2">
                                    <div suppressHydrationWarning className="flex justify-between items-start mb-2">
                                        <Badge variant={plan.type === 'weekly' ? 'default' : 'secondary'} className={plan.type === 'weekly' ? 'bg-purple-500 hover:bg-purple-600' : ''}>
                                            {plan.type === 'weekly' ? 'Weekly' : 'Daily'}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-lg truncate pr-8">{plan.name}</CardTitle>
                                    <CardDescription className="flex items-center gap-1 text-xs">
                                        <Calendar className="h-3 w-3" />
                                        {new Date(plan.createdAt).toLocaleDateString()}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div suppressHydrationWarning className="flex justify-between items-center mt-2 pt-2 border-t">
                                        <div suppressHydrationWarning className="text-sm">
                                            {plan.type === 'daily' ? (
                                                plan.isWeeklyDaily ? (
                                                    <div suppressHydrationWarning className="flex items-center gap-1 text-muted-foreground">
                                                        <Zap className="w-3 h-3" />
                                                        <span>1 Day</span>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <span className="font-semibold text-primary">{plan.plan?.totalCalories || 'N/A'}</span>
                                                        <span className="text-muted-foreground ml-1">kcal</span>
                                                    </>
                                                )
                                            ) : (
                                                <div suppressHydrationWarning className="flex items-center gap-1 text-muted-foreground">
                                                    <Zap className="w-3 h-3" />
                                                    <span>{plan.week?.length || 7} Days</span>
                                                </div>
                                            )}
                                        </div>
                                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
