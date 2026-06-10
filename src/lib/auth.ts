import { NextRequest } from 'next/server';
import jwt, { JwtPayload } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface DecodedToken extends JwtPayload {
    userId: string;
    email: string;
    name: string;
    role: string;
}

export function verifyToken(token: string): DecodedToken | null {
    try {
        const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
        return decoded;
    } catch (error) {
        return null;
    }
}

export function verifyAuth(req: Request | NextRequest): DecodedToken | null {
    try {
        const tokenCookie = (req as NextRequest).cookies.get('token');
        const token = tokenCookie?.value;

        if (!token) {
            return null;
        }

        return verifyToken(token);
    } catch (error) {
        return null;
    }
}
