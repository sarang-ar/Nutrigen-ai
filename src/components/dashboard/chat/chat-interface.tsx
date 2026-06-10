'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
    role: 'user' | 'model';
    content: string;
}

export function ChatInterface() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', content: "Hello! I'm your AI Nutritionist. How can I help you eat healthier today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    history: messages
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setMessages(prev => [...prev, { role: 'model', content: data.response }]);
            } else if (response.status === 429) {
                setMessages(prev => [...prev, { role: 'model', content: "😓 The AI is currently overwhelmed with requests. Please wait a moment and try again." }]);
            } else {
                setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I'm having trouble connecting right now. Please try again later." }]);
            }
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, something went wrong. Please try again." }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div suppressHydrationWarning className="flex flex-col h-[600px] border border-border rounded-xl overflow-hidden bg-background shadow-sm">
            <div suppressHydrationWarning className="bg-muted/30 p-4 border-b flex items-center gap-2">
                <div suppressHydrationWarning className="bg-primary/10 p-2 rounded-full">
                    <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div suppressHydrationWarning >
                    <h3 className="font-semibold text-lg">AI Nutritionist</h3>
                    <p className="text-xs text-muted-foreground">Ask about diet, food, & health</p>
                </div>
            </div>

            <div suppressHydrationWarning className="flex-1 p-4 overflow-y-auto">
                <div suppressHydrationWarning className="space-y-4 pr-4">
                    {messages.map((msg, i) => (
                        <motion.div suppressHydrationWarning key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                        >
                            <div suppressHydrationWarning className={`
                                w-8 h-8 rounded-full flex items-center justify-center shrink-0
                                ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}
                            `}>
                                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                            </div>
                            <div suppressHydrationWarning className={`
                                px-4 py-2.5 rounded-2xl max-w-[80%] text-sm leading-relaxed
                                ${msg.role === 'user'
                                    ? 'bg-primary text-primary-foreground rounded-tr-sm'
                                    : 'bg-muted text-foreground rounded-tl-sm'}
                            `}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}

                    {isLoading && (
                        <motion.div suppressHydrationWarning initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-3"
                        >
                            <div suppressHydrationWarning className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 text-muted-foreground">
                                <Bot className="w-4 h-4" />
                            </div>
                            <div suppressHydrationWarning className="bg-muted px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center h-10">
                                <motion.div suppressHydrationWarning className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                />
                                <motion.div suppressHydrationWarning className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
                                />
                                <motion.div suppressHydrationWarning className="w-2 h-2 bg-muted-foreground/40 rounded-full"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
                                />
                            </div>
                        </motion.div>
                    )}
                    <div suppressHydrationWarning ref={scrollRef} />
                </div>
            </div>

            <div suppressHydrationWarning className="p-4 border-t bg-muted/10">
                <div suppressHydrationWarning className="flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your question..."
                        className="bg-background"
                        disabled={isLoading}
                    />
                    <Button onClick={handleSend} disabled={isLoading || !input.trim()} size="icon">
                        <Send className="w-4 h-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}
