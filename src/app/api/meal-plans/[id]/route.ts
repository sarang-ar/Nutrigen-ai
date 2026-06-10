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

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const { id } = await params;
        const plan = await MealPlan.findOne({ _id: id, userId });

        if (!plan) {
            return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
        }

        return NextResponse.json(plan);

    } catch (error: any) {
        console.error('Fetch Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch meal plan' },
            { status: 500 }
        );
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const { id } = await params;
        const deletedPlan = await MealPlan.findOneAndDelete({ _id: id, userId });

        if (!deletedPlan) {
            return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Plan deleted successfully' });

    } catch (error: any) {
        console.error('Delete Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete meal plan' },
            { status: 500 }
        );
    }
}
