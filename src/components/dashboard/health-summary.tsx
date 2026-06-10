import { Activity, Flame, Target, Weight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface HealthSummaryProps {
    bmi: number;
    bmiCategory: string;
    dailyCalories: number;
    weight: number;
    goal: string;
}

export function HealthSummary({ bmi, bmiCategory, dailyCalories, weight, goal }: HealthSummaryProps) {
    const metrics = [
        {
            title: 'BMI',
            value: bmi.toString(),
            description: bmiCategory,
            icon: Activity,
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
        },
        {
            title: 'Calories',
            value: dailyCalories.toLocaleString(),
            description: 'Daily target',
            icon: Flame,
            color: 'text-orange-500',
            bgColor: 'bg-orange-500/10',
        },
        {
            title: 'Goal',
            value: goal,
            description: 'Target',
            icon: Target,
            color: 'text-green-500',
            bgColor: 'bg-green-500/10',
        },
        {
            title: 'Weight',
            value: `${weight} kg`,
            description: 'Current',
            icon: Weight,
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10',
        },
    ];

    return (
        <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
                <Card key={metric.title} className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {metric.title}
                        </CardTitle>
                        <div suppressHydrationWarning className={`p-2 rounded-full ${metric.bgColor}`}>
                            <metric.icon className={`h-4 w-4 ${metric.color}`} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div suppressHydrationWarning className="text-2xl font-bold">{metric.value}</div>
                        <p className="text-xs text-muted-foreground">
                            {metric.description}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
