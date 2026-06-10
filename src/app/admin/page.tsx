'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Utensils, FileText } from 'lucide-react';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ users: 0, foods: 0, plans: 0 });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/admin/stats');
                const data = await res.json();
                if (res.ok) {
                    setStats(data);
                }
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (isLoading) {
        return <div suppressHydrationWarning className="p-8">Loading stats...</div>;
    }

    return (
        <div suppressHydrationWarning className="space-y-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>

            <div suppressHydrationWarning className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div suppressHydrationWarning className="text-2xl font-bold">{stats.users}</div>
                        <p className="text-xs text-muted-foreground">Registered users</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Food Database</CardTitle>
                        <Utensils className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div suppressHydrationWarning className="text-2xl font-bold">{stats.foods}</div>
                        <p className="text-xs text-muted-foreground">Items in database</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Generated Plans</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div suppressHydrationWarning className="text-2xl font-bold">{stats.plans}</div>
                        <p className="text-xs text-muted-foreground">Total meal plans created</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
