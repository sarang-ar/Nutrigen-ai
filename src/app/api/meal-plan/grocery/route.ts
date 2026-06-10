import { NextResponse } from 'next/server';
import { generateGroceryList } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { plan } = body;

        console.log('Received Grocery List Request. Plan exists:', !!plan);
        if (plan) {
            console.log('Plan length:', JSON.stringify(plan).length);
        }

        if (!plan) {
            console.error('Error: Plan is missing in request body');
            return NextResponse.json(
                { error: 'Meal plan is required' },
                { status: 400 }
            );
        }

        const groceryList = await generateGroceryList(plan);
        console.log('Grocery List Generated Successfully. Categories:', groceryList?.categories?.length);

        return NextResponse.json(groceryList);
    } catch (error: any) {
        console.error('Grocery List API Error:', error);
        console.error('Error Stack:', error.stack);
        return NextResponse.json(
            { error: error.message || 'Failed to generate grocery list' },
            { status: 500 }
        );
    }
}
