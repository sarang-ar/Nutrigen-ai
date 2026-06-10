
import { NextResponse } from 'next/server';
import { chatWithNutritionist } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const { message, history } = await req.json();

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        console.log('Chat API: Received message:', message);
        const response = await chatWithNutritionist(message, history || []);
        console.log('Chat API: Got response length:', response.length);

        return NextResponse.json({ response });

    } catch (error: any) {
        console.error('Chat API Error Full:', error);

        if (error.message?.includes('AI service is busy') || error.message?.includes('429')) {
            return NextResponse.json(
                { error: 'System is busy, please try again shortly.', retry: true },
                { status: 429 }
            );
        }

        return NextResponse.json(
            { error: 'Failed to process chat message', details: error.message },
            { status: 500 }
        );
    }
}
