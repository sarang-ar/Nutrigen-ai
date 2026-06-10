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

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUserIdFromToken();
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const { id } = await params;
        const plan = await WeeklyMealPlan.findOne({ _id: id, userId });

        if (!plan) {
            return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
        }

        return NextResponse.json(plan);

    } catch (error: any) {
        console.error('Fetch  Weekly Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch weekly meal plan' },
            { status: 500 }
        );
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUserIdFromToken();
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const { id } = await params;
        const deletedPlan = await WeeklyMealPlan.findOneAndDelete({ _id: id, userId });

        if (!deletedPlan) {
            return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
        }

        return NextResponse.json({ message: 'Plan deleted successfully' });

    } catch (error: any) {
        console.error('Delete Weekly Plan Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete weekly meal plan' },
            { status: 500 }
        );
    }
}
