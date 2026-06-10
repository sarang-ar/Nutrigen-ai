import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';

// Helper to get user ID from token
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

import { calculateBMR, calculateTDEE, calculateGoalCalories } from '@/lib/calculations';

const profileSchema = z.object({
    age: z.coerce.number().min(18, 'Must be at least 18').max(120),
    gender: z.enum(['Male', 'Female', 'Other']),
    height: z.coerce.number().min(50).max(300),
    weight: z.coerce.number().min(20).max(500),
    activityLevel: z.enum(['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active']),
    medicalConditions: z.array(z.string()).optional(),
    allergies: z.array(z.string()).optional(),
    goal: z.enum(['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss']).optional(),
    dietaryType: z.enum(['Vegetarian', 'Non-Vegetarian', 'Vegan']).optional(),
    cuisinePreferences: z.array(z.string()).optional(),
    budget: z.enum(['Low', 'Medium', 'High']).optional(),
    dislikedFoods: z.array(z.string()).optional(),
});

export async function PUT(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const body = await req.json();
        const validation = profileSchema.safeParse(body);

        if (!validation.success) {
            console.error('Validation Error:', validation.error);
            return NextResponse.json(
                { error: validation.error.issues[0].message },
                { status: 400 }
            );
        }

        const { age, gender, height, weight, activityLevel, medicalConditions, allergies, goal, dietaryType, cuisinePreferences, budget, dislikedFoods } = validation.data;

        // Recalculate metrics
        const bmr = calculateBMR(age, gender, weight, height);
        const tdee = calculateTDEE(bmr, activityLevel);
        const currentGoal = goal || 'Maintenance'; // Default if not provided
        const dailyCalorieTarget = calculateGoalCalories(tdee, currentGoal);

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                age,
                gender,
                height,
                weight,
                activityLevel,
                medicalConditions,
                allergies,
                goal: currentGoal,
                dailyCalorieTarget,
                dietaryType,
                cuisinePreferences,
                budget,
                dislikedFoods,
            },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json(
            { message: 'Profile updated successfully', user: updatedUser },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Profile update error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
