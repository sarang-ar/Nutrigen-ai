'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const data = [
    { day: 'Mon', calories: 2100 },
    { day: 'Tue', calories: 2300 },
    { day: 'Wed', calories: 1950 },
    { day: 'Thu', calories: 2400 },
    { day: 'Fri', calories: 2000 },
    { day: 'Sat', calories: 2500 },
    { day: 'Sun', calories: 2200 },
];

export function CalorieChart() {
    return (
        <Card className="col-span-1 shadow-sm h-full flex flex-col">
            <CardHeader>
                <CardTitle>Weekly Calorie Intake</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-end">
                <div suppressHydrationWarning className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <XAxis
                                dataKey="day"
                                stroke="#888888"
                                fontSize={12}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Bar
                                dataKey="calories"
                                fill="hsl(var(--primary))"
                                radius={[4, 4, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
