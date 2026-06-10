import Link from 'next/link';
import { ChevronRight, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function RecentPlans() {
    const plans = [
        {
            id: 1,
            name: 'High Protein / Low Carb',
            date: 'Today',
            calories: 2100,
        },
        {
            id: 2,
            name: 'Balanced Maintenance',
            date: 'Yesterday',
            calories: 2200,
        },
        {
            id: 3,
            name: 'Recovery Day',
            date: 'Feb 15, 2026',
            calories: 2400,
        },
    ];

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Recent Plans</CardTitle>
                <Link href="/dashboard/plans">
                    <Button variant="ghost" size="sm" className="gap-1">
                        View All <ChevronRight className="h-4 w-4" />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                <div suppressHydrationWarning className="space-y-4">
                    {plans.map((plan) => (
                        <div suppressHydrationWarning key={plan.id}
                            className="flex items-center justify-between p-3 rounded-lg border bg-card/50 hover:bg-accent/50 transition-colors"
                        >
                            <div suppressHydrationWarning className="flex items-center gap-3">
                                <div suppressHydrationWarning className="p-2 rounded-md bg-primary/10 text-primary">
                                    <Calendar className="h-4 w-4" />
                                </div>
                                <div suppressHydrationWarning >
                                    <p className="text-sm font-medium leading-none">{plan.name}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {plan.date} • {plan.calories} kcal
                                    </p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
