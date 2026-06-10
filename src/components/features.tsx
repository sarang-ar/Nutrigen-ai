"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dna, Salad, Activity, Bot } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        title: "Genetic Algorithm Optimization",
        description: "Our AI analyzes your DNA markers to determine the optimal nutrient ratios for your body type.",
        icon: Dna,
        color: "text-blue-500",
        bgColor: "bg-blue-50",
    },
    {
        title: "Personalized Meal Plans",
        description: "Get weekly meal plans that perfectly match your taste preferences and nutritional needs.",
        icon: Salad,
        color: "text-green-500",
        bgColor: "bg-green-50",
    },
    {
        title: "Real-time Health Tracking",
        description: "Monitor your progress with interactive charts and adjust your plan as you evolve.",
        icon: Activity,
        color: "text-red-500",
        bgColor: "bg-red-50",
    },
    {
        title: "AI Nutrition Assistant",
        description: "24/7 chat support to answer your diet questions, suggest substitutions, and keep you on track.",
        icon: Bot,
        color: "text-purple-500",
        bgColor: "bg-purple-50",
    },
];

export function Features() {
    return (
        <section id="features" className="py-20 bg-white">
            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6">
                <div suppressHydrationWarning className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                        Advanced Science, Simplified
                    </h2>
                    <p className="text-gray-500 text-lg">
                        We combine cutting-edge genetic research with powerful AI to deliver the most effective nutrition plan you've ever had.
                    </p>
                </div>

                <div suppressHydrationWarning className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div suppressHydrationWarning key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div suppressHydrationWarning className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-4`}>
                                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                                    </div>
                                    <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-gray-500 text-base">
                                        {feature.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
