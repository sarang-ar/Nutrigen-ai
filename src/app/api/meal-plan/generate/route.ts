import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import MealPlan from '@/models/MealPlan';
import { generatePersonalizedPlan } from '@/lib/gemini';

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

        await connectToDatabase();
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const { preferences } = await req.json().catch(() => ({}));

        // Generate Plan with Gemini
        // Default to 2000 calories if target is missing
        const userProfile = {
            dailyCalorieTarget: preferences?.dailyCalorieTarget || user.dailyCalorieTarget || 2000,
            dietaryType: preferences?.dietaryType || user.dietaryType,
            dislikedFoods: user.dislikedFoods,
            cuisinePreferences: preferences?.cuisinePreferences || user.cuisinePreferences,
            allergies: user.allergies,
            goal: user.goal,
            duration: preferences?.duration || '1-day', // Support switching
            budget: user.budget
        };

        const generatedData = await generatePersonalizedPlan(userProfile);

        return NextResponse.json({
            plan: generatedData.plan,
            insights: generatedData.insights
        });

    } catch (error: any) {
        console.error('Meal Plan Generation Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate meal plan' },
            { status: 500 }
        );
    }
}
