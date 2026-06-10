'use client';

import { motion } from 'framer-motion';

interface BMIMeterProps {
    bmi: number;
    category: string;
    color: string;
}

export function BMIMeter({ bmi, category, color }: BMIMeterProps) {
    // BMI range: 15 to 40
    const minBMI = 15;
    const maxBMI = 40;
    const percentage = Math.min(Math.max((bmi - minBMI) / (maxBMI - minBMI), 0), 1);
    const rotation = -90 + percentage * 180; // -90deg to 90deg

    return (
        <div suppressHydrationWarning className="flex flex-col items-center justify-center p-6 bg-white dark:bg-card rounded-xl shadow-sm border">
            <h3 className="text-lg font-semibold mb-4">BMI Score</h3>

            <div suppressHydrationWarning className="relative w-64 h-32 overflow-hidden mb-4">
                {/* Gauge Background */}
                <div suppressHydrationWarning className="absolute top-0 left-0 w-full h-64 rounded-full border-[20px] border-gray-100 dark:border-gray-800 box-border" />

                {/* Colored Segments (Simplified overlay) */}
                <div suppressHydrationWarning className="absolute top-0 left-0 w-full h-full flex items-end justify-center">
                    <div suppressHydrationWarning className="w-full h-full absolute top-0 left-0" style={{
                        background: `conic-gradient(from 270deg, 
                    #3b82f6 0deg 36deg, 
                    #22c55e 36deg 72deg, 
                    #eab308 72deg 108deg, 
                    #ef4444 108deg 180deg
                 )`,
                        borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                        maskImage: 'radial-gradient(transparent 65%, black 66%)',
                        WebkitMaskImage: 'radial-gradient(transparent 65%, black 66%)'
                    }} />
                </div>

                {/* Needle */}
                <motion.div suppressHydrationWarning className="absolute bottom-0 left-1/2 w-1 h-[90%] bg-gray-800 dark:bg-white origin-bottom"
                    initial={{ rotate: -90 }}
                    animate={{ rotate: rotation }}
                    transition={{ type: 'spring', stiffness: 50, damping: 10 }}
                    style={{ translateX: '-50%' }}
                >
                    <div suppressHydrationWarning className="w-4 h-4 bg-gray-800 dark:bg-white rounded-full absolute -bottom-2 -left-1.5" />
                </motion.div>
            </div>

            <div suppressHydrationWarning className="text-center">
                <div suppressHydrationWarning className="text-4xl font-bold font-heading">{bmi}</div>
                <div suppressHydrationWarning className={`text-sm font-medium mt-1 ${color}`}>{category}</div>
            </div>
        </div>
    );
}
