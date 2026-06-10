"use client";

import Link from 'next/link';
import { LayoutDashboard, Utensils, Users, FileText, ArrowLeft, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function AdminLayout({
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

    return (
        <div suppressHydrationWarning className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="hidden w-64 border-r bg-white md:block">
                <div suppressHydrationWarning className="flex h-full flex-col">
                    <div suppressHydrationWarning className="flex h-14 items-center border-b px-6 font-bold text-lg text-primary">
                        NutriGen Admin
                    </div>
                    <nav className="flex-1 space-y-1 p-4">
                        <Link href="/admin" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 text-gray-700">
                            <LayoutDashboard className="h-5 w-5" />
                            Dashboard
                        </Link>
                        <Link href="/admin/foods" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 text-gray-700">
                            <Utensils className="h-5 w-5" />
                            Foods
                        </Link>
                        <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 text-gray-700">
                            <Users className="h-5 w-5" />
                            Users
                        </Link>
                        <Link href="/admin/plans" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 text-gray-700">
                            <FileText className="h-5 w-5" />
                            Plans
                        </Link>
                    </nav>
                    <div suppressHydrationWarning className="border-t p-4 space-y-2">
                        <Button asChild variant="outline" className="w-full justify-start gap-2">
                            <Link href="/dashboard">
                                <ArrowLeft className="h-4 w-4" />
                                Back to App
                            </Link>
                        </Button>
                        <Button variant="ghost" onClick={handleLogout} className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10">
                            <LogOut className="h-4 w-4" />
                            Log Out
                        </Button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}
