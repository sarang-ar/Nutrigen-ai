import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import WeeklyMealPlan from '@/models/WeeklyMealPlan';

import { cookies } from 'next/headers';

const getUserIdFromToken = async () => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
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
        const userId = await getUserIdFromToken();
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const { plan, insights, name } = body;

        await connectToDatabase();

        const newPlan = await WeeklyMealPlan.create({
            userId,
            name: name || 'My Weekly Plan',
            week: plan.week, // Expecting plan object to have a 'week' array
            insights
        });

        return NextResponse.json(newPlan, { status: 201 });

    } catch (error: any) {
        console.error('Save Weekly Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to save weekly plan', details: error.errors },
            { status: 500 }
        );
    }
}

export async function GET(req: Request) {
    try {
        const userId = await getUserIdFromToken();
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();
        const plans = await WeeklyMealPlan.find({ userId }).sort({ createdAt: -1 });

        return NextResponse.json(plans);

    } catch (error: any) {
        console.error('Fetch Weekly Plans Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch weekly plans' },
            { status: 500 }
        );
    }
}
