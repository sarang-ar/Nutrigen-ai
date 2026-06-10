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

export async function POST(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { plan, insights, name } = await req.json();

        if (!plan || !insights) {
            return NextResponse.json({ error: 'Missing plan data' }, { status: 400 });
        }

        await connectToDatabase();

        const newPlan = await MealPlan.create({
            userId,
            plan,
            insights,
            name: name || `Meal Plan ${new Date().toLocaleDateString()}`,
        });

        return NextResponse.json(newPlan, { status: 201 });

    } catch (error: any) {
        console.error('Save Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to save meal plan' },
            { status: 500 }
        );
    }
}

export async function GET(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const plans = await MealPlan.find({ userId })
            .select('name createdAt plan.totalCalories')
            .sort({ createdAt: -1 });

        return NextResponse.json(plans);

    } catch (error: any) {
        console.error('Fetch Plans Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch meal plans' },
            { status: 500 }
        );
    }
}
