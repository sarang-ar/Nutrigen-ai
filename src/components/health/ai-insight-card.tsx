'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AIInsightCardProps {
    insight: string;
    isLoading: boolean;
}

export function AIInsightCard({ insight, isLoading }: AIInsightCardProps) {
    return (
        <motion.div suppressHydrationWarning initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <Card className="border-primary/20 bg-primary/5 shadow-sm">
                <CardHeader className="flex flex-row items-center gap-2 pb-2">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                    <CardTitle className="text-lg text-primary">AI Health Insight</CardTitle>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div suppressHydrationWarning className="space-y-2 animate-pulse">
                            <div suppressHydrationWarning className="h-4 bg-primary/10 rounded w-3/4" />
                            <div suppressHydrationWarning className="h-4 bg-primary/10 rounded w-full" />
                            <div suppressHydrationWarning className="h-4 bg-primary/10 rounded w-5/6" />
                        </div>
                    ) : (
                        <div suppressHydrationWarning className="prose prose-sm dark:prose-invert max-w-none">
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                {insight}
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
}
