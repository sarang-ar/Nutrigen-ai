"use client";

import Link from 'next/link';
import { Sprout, LayoutDashboard, Utensils, User, Settings, LogOut, Menu, Activity, MessageSquareText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter();
    const { toast } = useToast();

    const handleLogout = async () => {
        try {
            const res = await fetch('/api/auth/logout', {
                method: 'POST',
            });

            if (res.ok) {
                toast({ title: "Success", description: "Logged out successfully" });
                router.refresh();
                router.push('/login');
            } else {
                toast({ title: "Error", description: "Failed to logout", variant: "destructive" });
            }
        } catch (error) {
            console.error("Logout failed", error);
            toast({ title: "Error", description: "Failed to logout", variant: "destructive" });
        }
    };

    const NavItems = () => (
        <>
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-primary/10 text-primary">
                <LayoutDashboard className="h-5 w-5" />
                Overview
            </Link>
            <Link href="/dashboard/plans" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Utensils className="h-5 w-5" />
                Meal Plans
            </Link>
            <Link href="/dashboard/chat" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <MessageSquareText className="h-5 w-5" />
                AI Assistant
            </Link>
            <Link href="/dashboard/profile" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <User className="h-5 w-5" />
                Profile
            </Link>
            <Link href="/dashboard/assessment" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Activity className="h-5 w-5" />
                Health Assessment
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Settings className="h-5 w-5" />
                Settings
            </Link>
        </>
    );

    return (
        <div suppressHydrationWarning className="flex min-h-screen bg-gray-50/50 dark:bg-gray-900">
            {/* Sidebar for desktop */}
            <aside className="hidden md:flex flex-col w-64 border-r bg-card px-4 py-6 fixed h-full">
                <div suppressHydrationWarning className="flex items-center gap-2 px-2 mb-8">
                    <div suppressHydrationWarning className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Sprout className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-heading font-bold">
                        NutriGen <span className="text-primary">AI</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-1">
                    <NavItems />
                </nav>

                <div suppressHydrationWarning className="mt-auto border-t pt-4">
                    <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                        <LogOut className="h-5 w-5" />
                        Log Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64">
                {/* Mobile Header */}
                <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b md:hidden">
                    <div suppressHydrationWarning className="flex items-center gap-2">
                        <div suppressHydrationWarning className="w-7 h-7 bg-primary rounded-md flex items-center justify-center">
                            <Sprout className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-heading font-bold text-lg">NutriGen AI</span>
                    </div>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="w-64 p-4">
                            <div suppressHydrationWarning className="flex items-center gap-2 mb-8">
                                <div suppressHydrationWarning className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                    <Sprout className="w-5 h-5 text-white" />
                                </div>
                                <span className="text-xl font-heading font-bold">
                                    NutriGen <span className="text-primary">AI</span>
                                </span>
                            </div>
                            <nav className="space-y-1 flex flex-col h-[calc(100vh-8rem)]">
                                <NavItems />
                                <div suppressHydrationWarning className="mt-auto pt-4 border-t">
                                    <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-3 text-muted-foreground">
                                        <LogOut className="h-5 w-5" />
                                        Log Out
                                    </Button>
                                </div>
                            </nav>
                        </SheetContent>
                    </Sheet>
                </header>

                <div suppressHydrationWarning
                    className="p-4 md:p-8 max-w-7xl mx-auto space-y-8"
                >
                    {children}
                </div>
            </main>
        </div>
    );
}
