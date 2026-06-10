import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import WeeklyMealPlan from '@/models/WeeklyMealPlan';
import User from '@/models/User';

export async function GET() {
    try {
        await connectToDatabase();

        // Ensure User model is registered before populating
        if (!User) await import('@/models/User');

        const plans = await WeeklyMealPlan.find({})
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        return NextResponse.json(plans);
    } catch (error) {
        console.error('Failed to fetch plans:', error);
        return NextResponse.json(
            { error: 'Failed to fetch plans' },
            { status: 500 }
        );
    }
}
