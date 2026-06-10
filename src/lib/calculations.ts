export const calculateBMI = (heightCm: number, weightKg: number) => {
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    return parseFloat(bmi.toFixed(1));
};

export const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-500', colorHex: '#3b82f6' };
    if (bmi < 25) return { category: 'Normal weight', color: 'text-green-500', colorHex: '#22c55e' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-500', colorHex: '#eab308' };
    return { category: 'Obesity', color: 'text-red-500', colorHex: '#ef4444' };
};

// Mifflin-St Jeor Equation
export const calculateBMR = (
    age: number,
    gender: 'Male' | 'Female' | 'Other',
    weightKg: number,
    heightCm: number
) => {
    let bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;

    if (gender === 'Male') {
        bmr += 5;
    } else if (gender === 'Female') {
        bmr -= 161;
    } else {
        // Average for Other
        bmr -= 78;
    }

    return Math.round(bmr);
};

export const calculateTDEE = (bmr: number, activityLevel: string) => {
    const multipliers: Record<string, number> = {
        'Sedentary': 1.2,
        'Lightly Active': 1.375,
        'Moderately Active': 1.55,
        'Very Active': 1.725,
        'Super Active': 1.9,
    };

    const multiplier = multipliers[activityLevel] || 1.2;
    return Math.round(bmr * multiplier);
};

export const calculateGoalCalories = (tdee: number, goal: string) => {
    let targetCalories = tdee;
    switch (goal) {
        case 'Weight Loss':
        case 'Fat Loss':
            targetCalories = tdee - 500;
            break;
        case 'Muscle Gain':
            targetCalories = tdee + 300;
            break;
        case 'Maintenance':
        default:
            targetCalories = tdee;
            break;
    }
    return Math.round(targetCalories);
};
