import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import Food from '@/models/Food';
import WeeklyMealPlan from '@/models/WeeklyMealPlan';

export async function GET() {
    try {
        await connectToDatabase();

        const userCount = await User.countDocuments();
        const foodCount = await Food.countDocuments();
        const planCount = await WeeklyMealPlan.countDocuments();

        return NextResponse.json({
            users: userCount,
            foods: foodCount,
            plans: planCount
        });
    } catch (error) {
        console.error('Failed to fetch stats:', error);
        return NextResponse.json(
            { error: 'Failed to fetch stats' },
            { status: 500 }
        );
    }
}
