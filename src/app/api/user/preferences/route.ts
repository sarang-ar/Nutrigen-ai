import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';

const preferencesSchema = z.object({
    dietaryType: z.enum(['Vegetarian', 'Non-Vegetarian', 'Vegan']),
    cuisinePreferences: z.array(z.string()),
    budget: z.number().positive(),
    dislikedFoods: z.array(z.string()),
});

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

export async function PUT(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();

        const body = await req.json();
        const validation = preferencesSchema.safeParse(body);

        if (!validation.success) {
            console.error('Validation Error:', validation.error);
            return NextResponse.json(
                { error: validation.error.issues[0].message },
                { status: 400 }
            );
        }

        const { dietaryType, cuisinePreferences, budget, dislikedFoods } = validation.data;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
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
            { message: 'Preferences updated successfully', user: updatedUser },
            { status: 200 }
        );
    } catch (error: any) {
        console.error('Preferences update error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
