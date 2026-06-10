import mongoose, { Schema, model, models } from 'mongoose';

const FoodSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please provide a food name'],
        maxlength: [100, 'Name cannot be more than 100 characters'],
    },
    calories: {
        type: Number,
        required: true,
    },
    protein: {
        type: Number,
        required: true,
    },
    carbs: {
        type: Number,
        required: true,
    },
    fat: {
        type: Number,
        required: true,
    },
    servingSize: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

const Food = models.Food || model('Food', FoodSchema);

export default Food;
