import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyAuth } from '@/lib/auth';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Check for admin routes
    if (pathname.startsWith('/admin')) {
        const decoded = verifyAuth(request);

        if (!decoded) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        if (decoded.role !== 'admin') {
            return NextResponse.redirect(new URL('/dashboard', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
