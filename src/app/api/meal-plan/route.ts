import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import MealPlan from '@/models/MealPlan';

const getUserIdFromToken = (req: Request) => {
    const token = req.headers.get('cookie')?.split('; ').find(row => row.startsWith('token='))?.split('=')[1];
    if (!token) return null;
    try {
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
        return decoded.userId;
    } catch (error) {
        return null;
    }
};

export async function GET(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();
        const mealPlan = await MealPlan.findOne({ userId });

        if (!mealPlan) {
            return NextResponse.json({ found: false });
        }

        return NextResponse.json({
            found: true,
            plan: mealPlan.plan,
            insights: mealPlan.insights
        });

    } catch (error: any) {
        console.error('Meal Plan Fetch Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch meal plan' },
            { status: 500 }
        );
    }
}
