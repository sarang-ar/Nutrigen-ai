'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CalorieDistChartProps {
    breakfast: number;
    lunch: number;
    dinner: number;
    snack: number;
}

export function CalorieDistChart({ breakfast, lunch, dinner, snack }: CalorieDistChartProps) {
    const data = [
        { name: 'Breakfast', calories: breakfast, color: '#f9fafb' },
        { name: 'Lunch', calories: lunch, color: '#f9fafb' },
        { name: 'Snack', calories: snack, color: '#f9fafb' },
        { name: 'Dinner', calories: dinner, color: '#f9fafb' },
    ];

    const colors = ['#eab308', '#ec4899', '#8b5cf6', '#3b82f6']; // Yellow, Pink, Violet, Blue

    return (
        <Card className="col-span-1 shadow-sm h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Calories per Meal</CardTitle>
            </CardHeader>
            <CardContent>
                <div suppressHydrationWarning style={{ width: '100%', height: 200 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="name"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                stroke="#888888"
                            />
                            <YAxis
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                                stroke="#888888"
                                hide
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            />
                            <Bar dataKey="calories" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
