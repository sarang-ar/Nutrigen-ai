import { ChatInterface } from '@/components/dashboard/chat/chat-interface';
import { MessageSquareText } from 'lucide-react';

export default function ChatPage() {
    return (
        <div suppressHydrationWarning className="max-w-4xl mx-auto py-8 px-4 space-y-8">
            <div suppressHydrationWarning>
                <h1 className="text-3xl font-heading font-bold flex items-center gap-2">
                    <MessageSquareText className="w-8 h-8 text-primary" />
                    AI Nutrition Assistant
                </h1>
                <p className="text-muted-foreground mt-2">
                    Get instant anwers to your diet and health questions.
                </p>
            </div>

            <ChatInterface />
        </div>
    );
}
