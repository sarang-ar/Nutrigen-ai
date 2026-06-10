import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import { generateMealReplacement } from '@/lib/gemini';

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

        const { currentMeal } = await req.json();

        if (!currentMeal) {
            return NextResponse.json({ error: 'Current meal data is required' }, { status: 400 });
        }

        await connectToDatabase();
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const userProfile = {
            dietaryType: user.dietaryType,
            dislikedFoods: user.dislikedFoods,
            allergies: user.allergies,
        };

        const replacement = await generateMealReplacement(currentMeal, userProfile);

        return NextResponse.json({ replacement });

    } catch (error: any) {
        console.error('Meal Replacement Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to replace meal' },
            { status: 500 }
        );
    }
}
