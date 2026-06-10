'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';

interface Plan {
    _id: string;
    userId: {
        _id: string;
        name: string;
        email: string;
    };
    week: number;
    startDate: string;
    createdAt: string;
}

export default function PlansPage() {
    const [plans, setPlans] = useState<Plan[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const res = await fetch('/api/admin/plans');
                const data = await res.json();
                if (res.ok) {
                    setPlans(data);
                }
            } catch (error) {
                console.error('Failed to fetch plans:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchPlans();
    }, []);

    return (
        <div suppressHydrationWarning className="space-y-6">
            <h1 className="text-3xl font-bold">Meal Plans</h1>

            <div suppressHydrationWarning className="rounded-md border">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 border-b">
                        <tr className="text-left">
                            <th className="p-4 font-medium">User</th>
                            <th className="p-4 font-medium">Week</th>
                            <th className="p-4 font-medium">Start Date</th>
                            <th className="p-4 font-medium">Generated On</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={4} className="p-4 text-center text-muted-foreground">Loading...</td>
                            </tr>
                        ) : plans.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="p-4 text-center text-muted-foreground">No plans found.</td>
                            </tr>
                        ) : (
                            plans.map((plan) => (
                                <tr key={plan._id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                                    <td className="p-4">
                                        <div suppressHydrationWarning className="font-medium">{plan.userId?.name || 'Unknown User'}</div>
                                        <div suppressHydrationWarning className="text-xs text-muted-foreground">{plan.userId?.email}</div>
                                    </td>
                                    <td className="p-4">Week {plan.week}</td>
                                    <td className="p-4">
                                        {plan.startDate ? format(new Date(plan.startDate), 'MMM d, yyyy') : 'N/A'}
                                    </td>
                                    <td className="p-4 text-muted-foreground">
                                        {format(new Date(plan.createdAt), 'MMM d, yyyy HH:mm')}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
