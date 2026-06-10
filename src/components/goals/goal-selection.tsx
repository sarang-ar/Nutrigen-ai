'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Dumbbell, TrendingDown, Activity, Battery, Loader2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const GOALS = [
    {
        id: 'Weight Loss',
        title: 'Weight Loss',
        description: 'Lose fat while maintaining muscle mass.',
        icon: TrendingDown,
        color: 'text-rose-500',
        bg: 'bg-rose-500/10',
        border: 'border-rose-500/20',
        hover: 'hover:border-rose-500',
    },
    {
        id: 'Muscle Gain',
        title: 'Muscle Gain',
        description: 'Build lean muscle and increase strength.',
        icon: Dumbbell,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        border: 'border-blue-500/20',
        hover: 'hover:border-blue-500',
    },
    {
        id: 'Maintenance',
        title: 'Maintenance',
        description: 'Maintain current weight and improve fitness.',
        icon: Activity,
        color: 'text-green-500',
        bg: 'bg-green-500/10',
        border: 'border-green-500/20',
        hover: 'hover:border-green-500',
    },
    {
        id: 'Fat Loss',
        title: 'Fat Loss',
        description: 'Focus on reducing body fat percentage.',
        icon: Battery,
        color: 'text-amber-500',
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20',
        hover: 'hover:border-amber-500',
    },
];

export function GoalSelection() {
    const router = useRouter();
    const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        if (!selectedGoal) return;
        setIsLoading(true);
        try {
            const res = await fetch('/api/user/goals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ goal: selectedGoal }),
            });

            if (!res.ok) throw new Error('Failed to save goal');

            router.push('/dashboard');
        } catch (error) {
            console.error('Error saving goal:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full max-w-4xl mx-auto shadow-xl border-primary/10">
            <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">What represents your goal?</CardTitle>
                <CardDescription className="text-lg">Select a goal so we can personalize your plan.</CardDescription>
            </CardHeader>
            <CardContent>
                <div suppressHydrationWarning className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {GOALS.map((goal) => {
                        const isSelected = selectedGoal === goal.id;
                        const Icon = goal.icon;
                        return (
                            <motion.div suppressHydrationWarning key={goal.id}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setSelectedGoal(goal.id)}
                                className={`cursor-pointer relative overflow-hidden rounded-xl border-2 p-6 transition-all duration-300 ${isSelected
                                        ? `border-primary bg-primary/5 shadow-md`
                                        : `${goal.border} bg-card hover:bg-muted/50 ${goal.hover}`
                                    }`}
                            >
                                <div suppressHydrationWarning className="flex items-start justify-between">
                                    <div suppressHydrationWarning className="flex items-center space-x-4">
                                        <div suppressHydrationWarning className={`p-3 rounded-full ${goal.bg} ${goal.color}`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <div suppressHydrationWarning >
                                            <h3 className="font-semibold text-lg">{goal.title}</h3>
                                            <p className="text-sm text-muted-foreground">{goal.description}</p>
                                        </div>
                                    </div>
                                    {isSelected && (
                                        <div suppressHydrationWarning className="absolute top-4 right-4 bg-primary text-primary-foreground p-1 rounded-full">
                                            <Check className="w-4 h-4" />
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </CardContent>
            <CardFooter className="flex justify-center pb-8">
                <Button
                    size="lg"
                    className="w-full max-w-sm text-lg"
                    onClick={handleSave}
                    disabled={!selectedGoal || isLoading}
                >
                    {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : 'Continue'}
                </Button>
            </CardFooter>
        </Card>
    );
}
