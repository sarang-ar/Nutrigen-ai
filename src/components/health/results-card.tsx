'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface ResultCardProps {
    title: string;
    value: string | number;
    unit?: string;
    description?: string;
    icon: LucideIcon;
    delay?: number;
    color?: string;
}

export function ResultCard({
    title,
    value,
    unit,
    description,
    icon: Icon,
    delay = 0,
    color = "text-primary"
}: ResultCardProps) {
    return (
        <motion.div suppressHydrationWarning initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
        >
            <Card className="h-full shadow-sm hover:shadow-md transition-all">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                    <Icon className={`w-4 h-4 ${color}`} />
                </CardHeader>
                <CardContent>
                    <div suppressHydrationWarning className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold">{value}</span>
                        {unit && <span className="text-sm text-muted-foreground font-medium">{unit}</span>}
                    </div>
                    {description && (
                        <p className="text-xs text-muted-foreground mt-1">{description}</p>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
}
