import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { z } from 'zod';
import { calculateBMI, calculateBMR, calculateTDEE, getBMICategory } from '@/lib/calculations';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

let aiInsight = '';
if (process.env.GEMINI_API_KEY) {
    try {
        // ... (rest of logic, just updating the check)
    } catch (error) {
        // ...
    }
} else {
    aiInsight = "AI insights require a valid API Key. Please configure GEMINI_API_KEY.";
}

const assessSchema = z.object({
    age: z.coerce.number(),
    gender: z.enum(['Male', 'Female', 'Other']),
    height: z.coerce.number(),
    weight: z.coerce.number(),
    activityLevel: z.string(),
    medicalConditions: z.array(z.string()).optional(),
    allergies: z.array(z.string()).optional(),
    goal: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const validation = assessSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { error: validation.error.issues[0].message },
                { status: 400 }
            );
        }

        const { age, gender, height, weight, activityLevel, medicalConditions, allergies, goal } = validation.data;

        // 1. Calculate Metrics
        const bmi = calculateBMI(height, weight);
        const { category: bmiCategory, color: bmiColor } = getBMICategory(bmi);
        const bmr = calculateBMR(age, gender as any, weight, height);
        const tdee = calculateTDEE(bmr, activityLevel);

        // 2. Generate AI Insight
        let aiInsight = "Could not generate insight at the moment.";

        if (process.env.GEMINI_API_KEY) {
            try {
                // Use a standard model
                const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

                const prompt = `
          Act as a professional nutritionist.
          Analyze these health metrics:
          - Age: ${age}, Gender: ${gender}
          - BMI: ${bmi} (${bmiCategory})
          - TDEE: ${tdee} kcal/day
          - Activity: ${activityLevel}
          - Conditions: ${medicalConditions?.join(', ') || 'None'}
          - Allergies: ${allergies?.join(', ') || 'None'}
          ${goal ? `- Goal: ${goal}` : ''}

          Provide a concise 3-paragraph health assessment:
          1. Current Status Analysis
          2. Nutritional Recommendations (Macro focus)
          3. Lifestyle/Health Advice

          Keep it encouraging and scientific but easy to understand.
          Format as plain text, no markdown.
        `;

                const result = await model.generateContent(prompt);
                const response = await result.response;
                aiInsight = response.text();
            } catch (error: any) {
                console.error("Gemini API Error:", error);
                if (error.message && error.message.includes('404')) {
                    aiInsight = "AI Not Enabled: Please enable 'Generative Language API' in Google Cloud.";
                } else {
                    aiInsight = "AI service temporarily unavailable.";
                }
            }
        } else {
            aiInsight = "AI insights require a valid API Key. Please configure GEMINI_API_KEY.";
        }

        return NextResponse.json({
            metrics: {
                bmi,
                bmiCategory,
                bmiColor,
                bmr,
                tdee,
            },
            insight: aiInsight,
        });

    } catch (error: any) {
        console.error('Assessment Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
