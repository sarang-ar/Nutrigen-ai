import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Food from '@/models/Food';

export async function GET(req: Request) {
    try {
        await connectToDatabase();
        const { searchParams } = new URL(req.url);
        const query = searchParams.get('q');

        let filter = {};
        if (query) {
            filter = { name: { $regex: query, $options: 'i' } };
        }

        const foods = await Food.find(filter).sort({ createdAt: -1 });

        return NextResponse.json(foods);
    } catch (error) {
        console.error('Failed to fetch foods:', error);
        return NextResponse.json(
            { error: 'Failed to fetch foods' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        await connectToDatabase();
        const body = await req.json();

        const food = await Food.create(body);

        return NextResponse.json(food, { status: 201 });
    } catch (error) {
        console.error('Failed to create food:', error);
        return NextResponse.json(
            { error: 'Failed to create food' },
            { status: 500 }
        );
    }
}
