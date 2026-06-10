'use client';

import { useState, useEffect } from 'react';
import { ProgressChart } from '@/components/dashboard/charts/progress-chart';
import { UpdateWeightDialog } from '@/components/dashboard/progress/update-weight-dialog';
import { GoalProgress } from '@/components/dashboard/progress/goal-progress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface WeightTrackerProps {
    height: number;
    goal: string;
}

export function WeightTracker({ height, goal }: WeightTrackerProps) {
    const [weightData, setWeightData] = useState<{ date: string; weight: number }[]>([]);
    const [currentWeight, setCurrentWeight] = useState<number | null>(null);
    const [startWeight, setStartWeight] = useState<number | null>(null);
    const [targetWeight, setTargetWeight] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchWeightData = async () => {
            try {
                const res = await fetch('/api/user/weight');
                const data = await res.json();
                if (res.ok) {
                    setCurrentWeight(data.currentWeight);
                    setTargetWeight(data.targetWeight);

                    // Format history for chart
                    const history = data.weightHistory || [];
                    const formattedHistory = history.map((entry: any) => ({
                        date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                        weight: entry.weight
                    }));
                    setWeightData(formattedHistory);

                    if (data.weightHistory.length > 0) {
                        setStartWeight(data.weightHistory[0].weight);
                    } else if (data.currentWeight) {
                        setStartWeight(data.currentWeight); // Fallback if no history yet
                    }
                }
            } catch (error) {
                console.error('Failed to fetch weight data:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchWeightData();
    }, []);

    const handleWeightUpdated = (newWeight: number, history: any[]) => {
        setCurrentWeight(newWeight);
        const safeHistory = history || [];
        const formattedHistory = safeHistory.map((entry: any) => ({
            date: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            weight: entry.weight
        }));
        setWeightData(formattedHistory);
    };

    const getAnalysis = () => {
        if (!currentWeight || !startWeight) return null;
        const diff = currentWeight - startWeight;
        const isLoss = diff < 0;

        return {
            diff: Math.abs(diff).toFixed(1),
            isLoss,
            verdict: isLoss ? 'Lost' : 'Gained'
        };
    };

    const analysis = getAnalysis();

    if (isLoading) {
        return <div suppressHydrationWarning className="animate-pulse h-[300px] bg-muted rounded-xl"></div>;
    }

    return (
        <div suppressHydrationWarning className="space-y-6">
            <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Current Weight</CardDescription>
                        <CardTitle className="text-2xl">{currentWeight} <span className="text-sm font-normal text-muted-foreground">kg</span></CardTitle>
                    </CardHeader>
                    <CardContent>
                        {analysis && (
                            <div suppressHydrationWarning className={`flex items-center text-xs ${analysis.isLoss ? 'text-green-500' : 'text-red-500'}`}>
                                {analysis.isLoss ? <TrendingDown className="h-3 w-3 mr-1" /> : <TrendingUp className="h-3 w-3 mr-1" />}
                                {analysis.diff} kg {analysis.verdict}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {currentWeight && (
                    <GoalProgress
                        currentWeight={currentWeight}
                        startWeight={startWeight || currentWeight}
                        targetWeight={targetWeight}
                        height={height}
                        goal={goal}
                    />
                )}
            </div>

            <Card className="p-6">
                <div suppressHydrationWarning className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold leading-none tracking-tight">Weight Progress</h3>
                    <UpdateWeightDialog onWeightUpdated={handleWeightUpdated} />
                </div>
                <div suppressHydrationWarning className="h-[350px] w-full">
                    <ProgressChart data={weightData} />
                </div>
            </Card>
        </div>
    );
}
