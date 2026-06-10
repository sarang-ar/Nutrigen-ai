import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '../../../../lib/auth';
import User from '@/models/User';
import dbConnect from '@/lib/db';

export async function POST(req: NextRequest) {
    try {
        const decoded = verifyAuth(req);
        if (!decoded) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { goal } = await req.json();

        if (!['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss'].includes(goal)) {
            return NextResponse.json({ error: 'Invalid goal' }, { status: 400 });
        }

        await dbConnect();
        const user = await User.findById(decoded.userId);

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Ensure user has required profile data
        if (!user.gender || !user.weight || !user.height || !user.age || !user.activityLevel) {
            return NextResponse.json({ error: 'Please generic profile information first' }, { status: 400 });
        }

        // Calculate BMR using Mifflin-St Jeor Equation
        let bmr;
        if (user.gender === 'Male') {
            bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age + 5;
        } else {
            bmr = 10 * user.weight + 6.25 * user.height - 5 * user.age - 161;
        }

        // Calculate TDEE based on activity level
        const activityMultipliers: { [key: string]: number } = {
            'Sedentary': 1.2,
            'Lightly Active': 1.375,
            'Moderately Active': 1.55,
            'Very Active': 1.725,
            'Super Active': 1.9,
        };

        const multiplier = activityMultipliers[user.activityLevel] || 1.2;
        const tdee = bmr * multiplier;

        // Adjust for goal
        let targetCalories = tdee;
        switch (goal) {
            case 'Weight Loss':
                targetCalories = tdee - 500;
                break;
            case 'Fat Loss':
                targetCalories = tdee - 500;
                break;
            case 'Muscle Gain':
                targetCalories = tdee + 300;
                break;
            case 'Maintenance':
                targetCalories = tdee;
                break;
        }

        user.goal = goal;
        user.dailyCalorieTarget = Math.round(targetCalories);

        await user.save();

        return NextResponse.json({
            message: 'Goal saved successfully',
            dailyCalorieTarget: user.dailyCalorieTarget
        });

    } catch (error) {
        console.error('Error saving goal:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
