"use client";

import { motion } from "framer-motion";
import { ClipboardList, Cpu, Utensils } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Enter Health Data",
        description: "Input your body metrics, goals, and optional DNA data file.",
        icon: ClipboardList,
    },
    {
        id: 2,
        title: "AI Optimization",
        description: "Our engine processes thousands of variables to find your ideal macro split.",
        icon: Cpu,
    },
    {
        id: 3,
        title: "Get Meal Plan",
        description: "Receive a delicious, easy-to-follow meal plan instantly.",
        icon: Utensils,
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-20 bg-gray-50/50">
            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6" >
                <div suppressHydrationWarning className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">
                        How It Works
                    </h2>
                    <p className="text-gray-500 text-lg">
                        Three simple steps to a healthier you.
                    </p>
                </div>

                <div suppressHydrationWarning className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
                    {/* Connector Line (Desktop) */}
                    <div suppressHydrationWarning className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10" />

                    {steps.map((step, index) => (
                        <motion.div suppressHydrationWarning key={step.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="text-center"
                        >
                            <div suppressHydrationWarning className="bg-white w-24 h-24 rounded-full mx-auto flex items-center justify-center shadow-sm border border-gray-100 mb-6 relative">
                                <div suppressHydrationWarning className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                                    {step.id}
                                </div>
                                <step.icon className="w-10 h-10 text-gray-700" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                            <p className="text-gray-500 max-w-xs mx-auto">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
