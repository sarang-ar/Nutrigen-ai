import mongoose, { Schema, model, models } from 'mongoose';

const WeightEntrySchema = new Schema({
    weight: { type: Number, required: true },
    date: { type: Date, default: Date.now }
}, { _id: false });

const UserSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        maxlength: [100, 'Email cannot be more than 100 characters'],
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    passwordHash: {
        type: String,
        required: [true, 'Please provide a password'],
    },
    age: {
        type: Number,
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
    },
    height: {
        type: Number, // in cm
    },
    weight: {
        type: Number, // in kg
    },
    activityLevel: {
        type: String,
        enum: ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active'],
    },
    medicalConditions: {
        type: [String],
        default: [],
    },
    allergies: {
        type: [String],
        default: [],
    },
    goal: {
        type: String,
        enum: ['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss'],
    },
    dailyCalorieTarget: {
        type: Number,
    },
    dietaryType: {
        type: String,
        enum: ['Vegetarian', 'Non-Vegetarian', 'Vegan'],
    },
    cuisinePreferences: {
        type: [String],
        default: [],
    },
    budget: {
        type: Number,
    },
    dislikedFoods: {
        type: [String],
        default: [],
    },
    weightHistory: {
        type: [WeightEntrySchema],
        default: []
    },
    targetWeight: {
        type: Number
    }
}, {
    timestamps: true,
});

const User = models.User || model('User', UserSchema);

export default User;
