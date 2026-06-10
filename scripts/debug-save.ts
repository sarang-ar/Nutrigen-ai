
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import mongoose from 'mongoose';



async function testSave() {
    try {
        const connectToDatabase = (await import('../src/lib/db')).default;
        const WeeklyMealPlan = (await import('../src/models/WeeklyMealPlan')).default;
        const User = (await import('../src/models/User')).default;

        console.log('Connecting to DB...');
        await connectToDatabase();
        console.log('Connected.');

        const user = await User.findOne();
        if (!user) {
            console.error('No user found');
            return;
        }
        console.log('Found user:', user._id);

        const dailyPlanData = {
            userId: user._id,
            name: 'Debug Daily Plan',
            week: [{
                day: 'Day 1',
                meals: {
                    breakfast: { name: 'Test B', calories: 100 },
                    lunch: { name: 'Test L', calories: 100 },
                    dinner: { name: 'Test D', calories: 100 },
                    snack: { name: 'Test S', calories: 100 },
                },
                totalCalories: 400
            }],
            insights: { analysis: 'Test', tips: ['Tip'] }
        };

        console.log('Validating daily plan...');
        const doc = new WeeklyMealPlan(dailyPlanData);
        try {
            await doc.validate();
            console.log('Validation passed.');
        } catch (err: any) {
            console.error('Validation failed:', JSON.stringify(err.errors, null, 2));
            return;
        }

        console.log('Saving daily plan...');
        await doc.save();
        console.log('Daily plan saved successfully.');

    } catch (error: any) {
        console.error('Error saving plan:', error.message);
        if (error.errors) {
            console.error('Validation errors:', JSON.stringify(error.errors, null, 2));
        }
    } finally {
        await mongoose.disconnect();
    }
}


testSave();
