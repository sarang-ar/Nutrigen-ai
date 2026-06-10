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

const MealPlanSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: {
        type: String,
        default: 'My Meal Plan',
    },
    plan: {
        breakfast: MealSchema,
        lunch: MealSchema,
        dinner: MealSchema,
        snack: MealSchema,
        totalCalories: Number,
    },
    insights: {
        analysis: String,
        tips: [String],
    },
}, {
    timestamps: true,
});

const MealPlan = models.MealPlan || model('MealPlan', MealPlanSchema);

export default MealPlan;
