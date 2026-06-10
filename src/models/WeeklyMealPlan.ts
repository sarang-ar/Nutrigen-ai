import mongoose, { Schema, model, models } from 'mongoose';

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
        ref: 'User',
        required: true,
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

const WeeklyMealPlan = models.WeeklyMealPlan || model('WeeklyMealPlan', WeeklyMealPlanSchema);

export default WeeklyMealPlan;
