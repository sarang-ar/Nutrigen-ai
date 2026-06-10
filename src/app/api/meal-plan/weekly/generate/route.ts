import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import { generateWeeklyPlan, generatePersonalizedPlan } from '@/lib/gemini';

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

// ... imports ...

export async function POST(req: Request) {
    try {
        const userId = await getUserIdFromToken();
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();
        const user = await User.findById(userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const { preferences } = await req.json().catch(() => ({}));
        const duration = preferences?.duration || '7-days';

        const userProfile = {
            dailyCalorieTarget: preferences?.dailyCalorieTarget || user.dailyCalorieTarget || 2000,
            dietaryType: preferences?.dietType || user.dietaryType,
            cuisinePreferences: preferences?.cuisine && preferences.cuisine !== 'Any' ? [preferences.cuisine] : [],
            dislikedFoods: user.dislikedFoods,
            allergies: user.allergies,
            medicalConditions: user.medicalConditions,
            goal: user.goal,
            budget: user.budget
        };

        let generatedData;

        if (duration === '1-day') {
            const singleDayData = await generatePersonalizedPlan(userProfile);

            // Calculate totals
            const meals = singleDayData.plan;
            let totalProtein = 0, totalCarbs = 0, totalFat = 0;
            ['breakfast', 'lunch', 'dinner', 'snack'].forEach(type => {
                if (meals[type]) {
                    totalProtein += meals[type].protein || 0;
                    totalCarbs += meals[type].carbs || 0;
                    totalFat += meals[type].fat || 0;
                }
            });

            // Wrap in weekly structure
            generatedData = {
                week: [{
                    day: 'Day 1',
                    meals: singleDayData.plan,
                    totalCalories: singleDayData.plan.totalCalories,
                    totalProtein,
                    totalCarbs,
                    totalFat,
                    totalCost: singleDayData.plan.totalCost
                }],
                insights: singleDayData.insights
            };
        } else {
            generatedData = await generateWeeklyPlan(userProfile);
        }

        return NextResponse.json(generatedData);

    } catch (error: any) {
        console.error('Weekly Meal Plan Generation Error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate weekly meal plan' },
            { status: 500 }
        );
    }
}
