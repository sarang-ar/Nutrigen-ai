import { NextResponse } from 'next/server';
import { generateRecipe } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        console.log('Recipe Generation Request Body:', body);
        const { mealName, preferences } = body;

        if (!mealName) {
            return NextResponse.json(
                { error: 'Meal name is required' },
                { status: 400 }
            );
        }

        const recipe = await generateRecipe(mealName, preferences || {});

        return NextResponse.json(recipe);
    } catch (error: any) {
        console.error('Recipe Generation API Error:', error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        return NextResponse.json(
            { error: errorMessage || 'Failed to generate recipe' },
            { status: 500 }
        );
    }
}
