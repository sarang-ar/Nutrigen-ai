import Link from "next/link";
import { Sprout, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div suppressHydrationWarning className="container mx-auto px-4 md:px-6">
                <div suppressHydrationWarning className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div suppressHydrationWarning className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div suppressHydrationWarning className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Sprout className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-heading font-bold text-gray-900">
                                NutriGen <span className="text-primary">AI</span>
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            Empowering your health journey with genetically optimized nutrition plans fueled by advanced AI.
                        </p>
                        <div suppressHydrationWarning className="flex gap-4">
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Facebook className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div suppressHydrationWarning >
                        <h4 className="font-bold text-gray-900 mb-6">Product</h4>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-primary transition-colors">Features</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Pricing</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Case Studies</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Reviews</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Updates</Link></li>
                        </ul>
                    </div>

                    <div suppressHydrationWarning >
                        <h4 className="font-bold text-gray-900 mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Team</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Partners</Link></li>
                        </ul>
                    </div>

                    <div suppressHydrationWarning >
                        <h4 className="font-bold text-gray-900 mb-6">Legal</h4>
                        <ul className="space-y-3 text-sm text-gray-500">
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div suppressHydrationWarning className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} NutriGen AI. All rights reserved.
                    </p>
                    <div suppressHydrationWarning className="flex gap-8 text-sm text-gray-400">
                        <span>Made with ❤️ for health.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
