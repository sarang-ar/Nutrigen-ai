import Link from 'next/link';
import { PlusCircle, FileText, UserCog, MessageSquare, Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function QuickActions() {
    const actions = [
        {
            label: 'Generate Plan',
            icon: PlusCircle,
            href: '/dashboard/meal-planner',
            color: 'text-primary',
            bgColor: 'bg-primary/10',
        },
        {
            label: 'Update Profile',
            icon: UserCog,
            href: '/dashboard/profile',
            color: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
        },
        {
            label: 'View Meal Plan',
            icon: FileText,
            href: '/dashboard/plans',
            color: 'text-orange-500',
            bgColor: 'bg-orange-500/10',
        },
        {
            label: 'Chat with AI',
            icon: MessageSquare,
            href: '/dashboard/chat',
            color: 'text-purple-500',
            bgColor: 'bg-purple-500/10',
        },
    ];

    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
                {actions.map((action) => (
                    <Link key={action.label} href={action.href}>
                        <Button
                            variant="outline"
                            className="w-full h-auto py-4 flex flex-col items-center gap-2 hover:bg-accent hover:text-accent-foreground transition-all"
                        >
                            <div suppressHydrationWarning className={`p-2 rounded-full ${action.bgColor}`}>
                                <action.icon className={`h-6 w-6 ${action.color}`} />
                            </div>
                            <span className="text-sm font-medium">{action.label}</span>
                        </Button>
                    </Link>
                ))}
            </CardContent>
        </Card>
    );
}
