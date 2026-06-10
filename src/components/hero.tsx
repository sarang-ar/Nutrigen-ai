"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Activity, Zap, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
            {/* Background Shapes */}
            <div suppressHydrationWarning className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none" >
                <div suppressHydrationWarning className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-50" />
                <div suppressHydrationWarning className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl opacity-50" />
            </div>

            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6" >
                <div suppressHydrationWarning className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" >

                    {/* Text Content */}
                    <motion.div suppressHydrationWarning initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div suppressHydrationWarning className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm border border-primary/20 rounded-full px-4 py-1.5 mb-6 shadow-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                                AI-Powered Nutrition v1.0
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-[1.1] mb-6">
                            Personalized Nutrition <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                                Designed by Your DNA
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                            Stop guessing with your diet. Our genetic algorithms analyze your unique body profile to generate the perfect meal plan for your goals.
                        </p>

                        <div suppressHydrationWarning className="flex flex-col sm:flex-row items-center gap-4">
                            <Button asChild size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-base shadow-lg shadow-primary/25">
                                <Link href="/register">
                                    Start Your Journey
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8 h-12 text-base border-gray-300 hover:bg-gray-50/50">
                                <Link href="/how-it-works">
                                    How It Works <ArrowRight className="ml-2 w-4 h-4" />
                                </Link>
                            </Button>
                        </div>

                        <div suppressHydrationWarning className="mt-10 flex items-center gap-8 text-gray-500 text-sm font-medium">
                            <div suppressHydrationWarning className="flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-primary" />
                                <span>Legally Verified</span>
                            </div>
                            <div suppressHydrationWarning className="flex items-center gap-2">
                                <Zap className="w-5 h-5 text-primary" />
                                <span>Instant API</span>
                            </div>
                            <div suppressHydrationWarning className="flex items-center gap-2">
                                <Activity className="w-5 h-5 text-primary" />
                                <span>Science Backed</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Graphic/Visual */}
                    <motion.div suppressHydrationWarning initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative"
                    >
                        <div suppressHydrationWarning className="relative z-10 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 max-w-md mx-auto lg:ml-auto">
                            <div suppressHydrationWarning className="flex items-center justify-between mb-6">
                                <div suppressHydrationWarning >
                                    <h3 className="text-lg font-bold text-gray-900">Your Daily Targets</h3>
                                    <p className="text-sm text-gray-500">Based on your metabolic profile</p>
                                </div>
                                <div suppressHydrationWarning className="p-2 bg-green-100 rounded-full">
                                    <Activity className="w-5 h-5 text-primary" />
                                </div>
                            </div>

                            <div suppressHydrationWarning className="space-y-4">
                                {/* Mock Data Bars */}
                                <div suppressHydrationWarning className="space-y-2">
                                    <div suppressHydrationWarning className="flex justify-between text-sm">
                                        <span className="font-medium text-gray-700">Protein</span>
                                        <span className="text-primary font-bold">140g</span>
                                    </div>
                                    <div suppressHydrationWarning className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div suppressHydrationWarning initial={{ width: 0 }}
                                            animate={{ width: "80%" }}
                                            transition={{ duration: 1, delay: 1 }}
                                            className="h-full bg-primary rounded-full"
                                        />
                                    </div>
                                </div>

                                <div suppressHydrationWarning className="space-y-2">
                                    <div suppressHydrationWarning className="flex justify-between text-sm">
                                        <span className="font-medium text-gray-700">Carbs</span>
                                        <span className="text-blue-500 font-bold">220g</span>
                                    </div>
                                    <div suppressHydrationWarning className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div suppressHydrationWarning initial={{ width: 0 }}
                                            animate={{ width: "60%" }}
                                            transition={{ duration: 1, delay: 1.2 }}
                                            className="h-full bg-blue-500 rounded-full"
                                        />
                                    </div>
                                </div>

                                <div suppressHydrationWarning className="space-y-2">
                                    <div suppressHydrationWarning className="flex justify-between text-sm">
                                        <span className="font-medium text-gray-700">Fats</span>
                                        <span className="text-orange-500 font-bold">65g</span>
                                    </div>
                                    <div suppressHydrationWarning className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                        <motion.div suppressHydrationWarning initial={{ width: 0 }}
                                            animate={{ width: "45%" }}
                                            transition={{ duration: 1, delay: 1.4 }}
                                            className="h-full bg-orange-500 rounded-full"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div suppressHydrationWarning className="mt-6 pt-6 border-t border-gray-100">
                                <div suppressHydrationWarning className="flex items-center gap-3">
                                    <div suppressHydrationWarning className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">You</div>
                                    <div suppressHydrationWarning >
                                        <p className="text-sm font-medium text-gray-900">"This plan fits my lifestyle perfectly!"</p>
                                        <div suppressHydrationWarning className="flex text-yellow-400 text-xs mt-0.5">★★★★★</div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Decoration card behind */}
                        <div suppressHydrationWarning className="absolute -top-4 -right-4 w-full h-full bg-primary/5 rounded-2xl -z-10" />
                        <div suppressHydrationWarning className="absolute -bottom-4 -left-4 w-full h-full bg-secondary/5 rounded-2xl -z-10" />

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
