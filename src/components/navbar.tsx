"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Sprout, LogOut, User } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Testimonials", href: "#testimonials" },
];

interface NavbarProps {
    user?: {
        name: string;
        email: string;
        role: string;
    } | null;
}

export function Navbar({ user }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);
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
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
        >
            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between" >
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div suppressHydrationWarning className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Sprout className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-heading font-bold text-gray-900">
                        NutriGen <span className="text-primary">AI</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div suppressHydrationWarning className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Auth Buttons */}
                <div suppressHydrationWarning className="hidden md:flex items-center gap-4">
                    {user ? (
                        <>
                            <Button asChild variant="ghost" className="text-gray-600 hover:text-primary gap-2">
                                <Link href={user.role === 'admin' ? '/admin' : '/dashboard'}>
                                    <User className="w-4 h-4" />
                                    {user.name}
                                </Link>
                            </Button>
                            <Button variant="ghost" onClick={handleLogout} className="text-gray-600 hover:text-destructive hover:bg-destructive/10 gap-2">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button asChild variant="ghost" className="text-gray-600 hover:text-primary hover:bg-primary/10">
                                <Link href="/login">
                                    Login
                                </Link>
                            </Button>
                            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full px-6">
                                <Link href="/register">
                                    Get Started
                                </Link>
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile Menu */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon">
                            <Menu className="w-6 h-6 text-gray-600" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right">
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                        <div suppressHydrationWarning className="flex flex-col gap-6 mt-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-gray-900 hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div suppressHydrationWarning className="h-px bg-gray-100 my-2" />
                            {user ? (
                                <>
                                    <Button asChild variant="outline" className="w-full justify-start gap-2">
                                        <Link href={user.role === 'admin' ? '/admin' : '/dashboard'} onClick={() => setIsOpen(false)}>
                                            <User className="w-4 h-4" />
                                            Dashboard
                                        </Link>
                                    </Button>
                                    <Button variant="ghost" onClick={() => { setIsOpen(false); handleLogout(); }} className="w-full justify-start gap-2 text-destructive hover:text-destructive hover:bg-destructive/10">
                                        <LogOut className="w-4 h-4" />
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button asChild variant="outline" className="w-full justify-center">
                                        <Link href="/login" onClick={() => setIsOpen(false)}>
                                            Login
                                        </Link>
                                    </Button>
                                    <Button asChild className="w-full justify-center bg-primary hover:bg-primary/90">
                                        <Link href="/register" onClick={() => setIsOpen(false)}>
                                            Get Started
                                        </Link>
                                    </Button>
                                </>
                            )}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </motion.nav>
    );
}
