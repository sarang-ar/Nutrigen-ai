"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image"; // In a real app we'd use Next/Image, for now placeholders

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Marathon Runner",
        content: "I've tried every diet out there. NutriGen AI was the first time it felt like the plan was actually made for MY body. My energy levels are through the roof!",
        rating: 5,
    },
    {
        name: "Michael Chen",
        role: "Software Engineer",
        content: "The genetic insights were eye-opening. I didn't realize I was sensitive to certain fats. The AI adjusted my plan and I lost 10lbs in a month.",
        rating: 5,
    },
    {
        name: "Emma Wilson",
        role: "Yoga Instructor",
        content: "Love how easy the app is to use. The meal plans are delicious and don't feel restrictive at all. Highly recommend!",
        rating: 4,
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-white">
            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6" >
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-gray-900 mb-16">
                    Trusted by Thousands
                </h2>

                <div suppressHydrationWarning className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div suppressHydrationWarning key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-gray-100 shadow-lg shadow-gray-200/50">
                                <CardHeader className="pb-4">
                                    <div suppressHydrationWarning className="flex gap-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-4 h-4 ${i < t.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />
                                        ))}
                                    </div>
                                    <p className="text-gray-600 italic leading-relaxed">"{t.content}"</p>
                                </CardHeader>
                                <CardContent>
                                    <div suppressHydrationWarning className="flex items-center gap-4 mt-2">
                                        <div suppressHydrationWarning className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-bold text-gray-500">
                                            {t.name.charAt(0)}
                                        </div>
                                        <div suppressHydrationWarning >
                                            <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                                            <p className="text-xs text-gray-500">{t.role}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
