import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import { z } from 'zod';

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

const weightSchema = z.object({
    weight: z.number().min(20).max(500),
    date: z.string().optional(), // ISO date string
    targetWeight: z.number().min(20).max(500).optional(),
});

export async function GET(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await connectToDatabase();
        const user = await User.findById(userId).select('weight weightHistory targetWeight goal');

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            currentWeight: user.weight,
            weightHistory: user.weightHistory || [],
            targetWeight: user.targetWeight,
            goal: user.goal
        });
    } catch (error) {
        console.error('Error fetching weight data:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const userId = getUserIdFromToken(req);
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const validation = weightSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json({ error: validation.error.errors[0].message }, { status: 400 });
        }

        const { weight, date, targetWeight } = validation.data;

        await connectToDatabase();

        const user = await User.findById(userId);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        if (!user.weightHistory) {
            console.log('Initializing weightHistory');
            user.weightHistory = [];
        }

        console.log('Current History Length:', user.weightHistory.length);

        user.weight = weight;
        user.weightHistory.push({
            weight: weight,
            date: date ? new Date(date) : new Date()
        });

        console.log('Post-Push History Length:', user.weightHistory.length);
        user.markModified('weightHistory');

        if (targetWeight) {
            user.targetWeight = targetWeight;
        }

        await user.save();

        return NextResponse.json({
            message: 'Weight updated successfully',
            currentWeight: user.weight,
            weightHistory: user.weightHistory || [],
            targetWeight: user.targetWeight
        });
    } catch (error) {
        console.error('Error updating weight:', error);
        return NextResponse.json({ error: 'Internal server error', details: String(error) }, { status: 500 });
    }
}
