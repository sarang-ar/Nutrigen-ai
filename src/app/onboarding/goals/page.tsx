'use client';

import { GoalSelection } from '@/components/goals/goal-selection';

export default function GoalsPage() {
    return (
        <div suppressHydrationWarning className="container mx-auto py-10 px-4">
            <GoalSelection />
        </div>
    );
}
