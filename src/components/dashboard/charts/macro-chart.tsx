'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


interface MacroChartProps {
    protein?: number;
    carbs?: number;
    fats?: number;
}

export function MacroChart({
    protein = 140,
    carbs = 250,
    fats = 70
}: MacroChartProps) {
    const data = [
        { name: 'Protein', value: protein, color: '#10b981' }, // emerald-500
        { name: 'Carbs', value: carbs, color: '#3b82f6' },   // blue-500
        { name: 'Fats', value: fats, color: '#f59e0b' },    // amber-500
    ];

    return (
        <Card className="col-span-1 shadow-sm h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-base font-medium">Core Macros (g)</CardTitle>
            </CardHeader>
            <CardContent>
                <div suppressHydrationWarning style={{ width: '100%', height: 350 }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={110}
                                outerRadius={140}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                <div suppressHydrationWarning className="mt-2 flex justify-center gap-4 text-xs font-medium">
                    {data.map((item) => (
                        <div suppressHydrationWarning key={item.name} className="flex items-center gap-1.5">
                            <div suppressHydrationWarning className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                            <span className="text-muted-foreground">{item.name}: {item.value}g</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
