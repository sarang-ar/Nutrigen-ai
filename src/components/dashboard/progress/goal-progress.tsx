'use client';

import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { calculateBMI, getBMICategory } from '@/lib/calculations';

interface GoalProgressProps {
    currentWeight: number;
    startWeight: number;
    targetWeight: number | null;
    height: number; // cm
    goal: string;
}

export function GoalProgress({ currentWeight, startWeight, targetWeight, height, goal }: GoalProgressProps) {
    const bmi = calculateBMI(height, currentWeight);
    const { category, color } = getBMICategory(bmi);

    // Calculate Goal Progress
    let progress = 0;
    if (targetWeight && startWeight !== currentWeight) {
        const totalToLose = startWeight - targetWeight;
        const lostSoFar = startWeight - currentWeight;

        if (totalToLose !== 0) {
            progress = Math.min(100, Math.max(0, (lostSoFar / totalToLose) * 100));
        }
    } else if (currentWeight === targetWeight) {
        progress = 100;
    }

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-lg">Goal Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* BMI Progress */}
                <div suppressHydrationWarning className="space-y-2">
                    <div suppressHydrationWarning className="flex justify-between text-sm">
                        <span className="text-muted-foreground">BMI Score</span>
                        <span className={`font-medium ${color}`}>{bmi} ({category})</span>
                    </div>
                    <div suppressHydrationWarning className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                        {/* Custom multi-color bar for BMI generic visualization could go here, but using simple progress for now */}
                        <div suppressHydrationWarning className="h-full w-full bg-gradient-to-r from-blue-400 via-green-400 to-red-400 opacity-20 relative">
                            <div suppressHydrationWarning className="absolute top-0 bottom-0 w-1 bg-black dark:bg-white"
                                style={{ left: `${Math.min(100, Math.max(0, (bmi - 15) * 4))}%` }}
                            />
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground text-right pt-1">Target: 18.5 - 24.9</p>
                </div>

                {/* Weight Goal Progress */}
                {targetWeight && (
                    <div suppressHydrationWarning className="space-y-2">
                        <div suppressHydrationWarning className="flex justify-between text-sm">
                            <span className="text-muted-foreground">{goal}</span>
                            <span className="font-medium">{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                        <div suppressHydrationWarning className="flex justify-between text-xs text-muted-foreground">
                            <span>Start: {startWeight}kg</span>
                            <span>Target: {targetWeight}kg</span>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
