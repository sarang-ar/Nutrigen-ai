import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Food from '@/models/Food';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectToDatabase();
        const body = await req.json();

        const food = await Food.findByIdAndUpdate(params.id, body, {
            new: true,
            runValidators: true,
        });

        if (!food) {
            return NextResponse.json(
                { error: 'Food not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(food);
    } catch (error) {
        console.error('Failed to update food:', error);
        return NextResponse.json(
            { error: 'Failed to update food' },
            { status: 500 }
        );
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        await connectToDatabase();

        const food = await Food.findByIdAndDelete(params.id);

        if (!food) {
            return NextResponse.json(
                { error: 'Food not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: 'Food deleted successfully' });
    } catch (error) {
        console.error('Failed to delete food:', error);
        return NextResponse.json(
            { error: 'Failed to delete food' },
            { status: 500 }
        );
    }
}
