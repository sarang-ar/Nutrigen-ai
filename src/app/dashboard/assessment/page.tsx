'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Flame, Heart, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { BMIMeter } from '@/components/health/bmi-meter';
import { ResultCard } from '@/components/health/results-card';
import { AIInsightCard } from '@/components/health/ai-insight-card';

export default function AssessmentPage() {
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any>(null);
    const [formData, setFormData] = useState({
        age: 30,
        gender: 'Male',
        height: 175,
        weight: 75,
        activityLevel: 'Moderately Active',
        goal: 'Weight Loss',
    });

    const handleAssess = async () => {
        setLoading(true);
        setResults(null);

        try {
            const res = await fetch('/api/health/assess', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            if (res.ok) {
                setResults(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div suppressHydrationWarning className="space-y-8 max-w-5xl mx-auto">
            <div suppressHydrationWarning>
                <h2 className="text-3xl font-heading font-bold tracking-tight">Health Assessment</h2>
                <p className="text-muted-foreground">
                    Get a comprehensive analysis of your metabolic health and personalized AI recommendations.
                </p>
            </div>

            <div suppressHydrationWarning className="grid gap-8 md:grid-cols-12">
                {/* Input Form */}
                <div suppressHydrationWarning className="md:col-span-4 space-y-6">
                    <div suppressHydrationWarning className="p-6 bg-card rounded-xl border shadow-sm space-y-4">
                        <h3 className="font-semibold text-lg">Your Metrics</h3>

                        <div suppressHydrationWarning className="grid grid-cols-2 gap-4">
                            <div suppressHydrationWarning className="space-y-2">
                                <Label>Age</Label>
                                <Input
                                    type="number"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                                />
                            </div>
                            <div suppressHydrationWarning className="space-y-2">
                                <Label>Gender</Label>
                                <Select
                                    value={formData.gender}
                                    onValueChange={(val: string) => setFormData({ ...formData, gender: val })}
                                >
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Male">Male</SelectItem>
                                        <SelectItem value="Female">Female</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div suppressHydrationWarning className="grid grid-cols-2 gap-4">
                            <div suppressHydrationWarning className="space-y-2">
                                <Label>Height (cm)</Label>
                                <Input
                                    type="number"
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
                                />
                            </div>
                            <div suppressHydrationWarning className="space-y-2">
                                <Label>Weight (kg)</Label>
                                <Input
                                    type="number"
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: Number(e.target.value) })}
                                />
                            </div>
                        </div>

                        <div suppressHydrationWarning className="space-y-2">
                            <Label>Activity Level</Label>
                            <Select
                                value={formData.activityLevel}
                                onValueChange={(val: string) => setFormData({ ...formData, activityLevel: val })}
                            >
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Sedentary">Sedentary</SelectItem>
                                    <SelectItem value="Lightly Active">Lightly Active</SelectItem>
                                    <SelectItem value="Moderately Active">Moderately Active</SelectItem>
                                    <SelectItem value="Very Active">Very Active</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Button
                            className="w-full mt-4"
                            variant="gradient"
                            onClick={handleAssess}
                            disabled={loading}
                        >
                            {loading ? 'Analyzing...' : 'Run Assessment'}
                        </Button>
                    </div>
                </div>

                {/* Results Display */}
                <div suppressHydrationWarning className="md:col-span-8 space-y-6">
                    {results ? (
                        <motion.div suppressHydrationWarning
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-6"
                        >
                            <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                <div suppressHydrationWarning className="lg:col-span-1">
                                    <BMIMeter
                                        bmi={results.metrics.bmi}
                                        category={results.metrics.bmiCategory}
                                        color={results.metrics.bmiColor}
                                    />
                                </div>
                                <div suppressHydrationWarning className="lg:col-span-2 grid grid-cols-2 gap-4">
                                    <ResultCard
                                        title="BMR"
                                        value={results.metrics.bmr}
                                        unit="kcal"
                                        description="Basal Metabolic Rate"
                                        icon={Flame}
                                        delay={0.1}
                                        color="text-orange-500"
                                    />
                                    <ResultCard
                                        title="TDEE"
                                        value={results.metrics.tdee}
                                        unit="kcal"
                                        description="Daily Energy Expenditure"
                                        icon={Activity}
                                        delay={0.2}
                                        color="text-blue-500"
                                    />
                                    <ResultCard
                                        title="Ideal Range"
                                        value="65-78"
                                        unit="kg"
                                        description="Healthy weight target"
                                        icon={TrendingUp}
                                        delay={0.3}
                                        color="text-green-500"
                                    />
                                    <ResultCard
                                        title="Heart Health"
                                        value="Good"
                                        description="Based on BMI & Activity"
                                        icon={Heart}
                                        delay={0.4}
                                        color="text-red-500"
                                    />
                                </div>
                            </div>

                            <div suppressHydrationWarning className="pt-4">
                                <AIInsightCard
                                    insight={results.insight}
                                    isLoading={false}
                                />
                            </div>
                        </motion.div>
                    ) : (
                        <div suppressHydrationWarning className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl bg-gray-50/50 dark:bg-gray-900/50 text-muted-foreground">
                            <Activity className="w-12 h-12 mb-4 opacity-20" />
                            <p className="text-lg">Enter your details and run the assessment to see your health report.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
