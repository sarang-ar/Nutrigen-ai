
const mongoose = require('mongoose');
const { Schema } = mongoose;

const MealSchema = new Schema({
    id: String,
    name: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    category: String,
    dietaryType: String,
    cuisine: String,
}, { _id: false });

const DailyPlanSchema = new Schema({
    day: {
        type: String, // "Monday", "Tuesday", etc.
        required: true,
    },
    meals: {
        breakfast: MealSchema,
        lunch: MealSchema,
        dinner: MealSchema,
        snack: MealSchema,
    },
    totalCalories: Number,
    totalProtein: Number,
    totalCarbs: Number,
    totalFat: Number,
}, { _id: false });

const WeeklyMealPlanSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        required: true, // removed ref for test
    },
    name: {
        type: String,
        default: 'My Weekly Plan',
    },
    week: [DailyPlanSchema], // Array of 7 days
    insights: {
        analysis: String,
        tips: [String],
    },
}, {
    timestamps: true,
});

const WeeklyMealPlan = mongoose.model('WeeklyMealPlan_Test', WeeklyMealPlanSchema);

async function testValidation() {
    try {
        const dailyPlanData = {
            userId: new mongoose.Types.ObjectId(),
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

        console.log('Validating daily plan structure...');
        const doc = new WeeklyMealPlan(dailyPlanData);
        await doc.validate();
        console.log('Validation passed!');

    } catch (error) {
        console.error('Validation failed:', JSON.stringify(error.errors, null, 2));
    }
}

testValidation();
