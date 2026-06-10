import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import { ProfileContainer } from '@/components/profile/profile-container';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return null;

    try {
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
        await connectToDatabase();
        // Convert Mongoose document to plain object to avoid serialization issues
        const user = await User.findById(decoded.userId).lean();
        if (user) {
            // Convert _id and dates to strings
            return JSON.parse(JSON.stringify(user));
        }
        return null;
    } catch (error) {
        return null;
    }
}

export default async function ProfilePage() {
    const user = await getUser();

    return (
        <div suppressHydrationWarning className="space-y-6">
            <div suppressHydrationWarning>
                <h2 className="text-3xl font-heading font-bold tracking-tight">Profile Setup</h2>
                <p className="text-muted-foreground">
                    Complete or update your profile to get personalized nutrition plans.
                </p>
            </div>
            <ProfileContainer initialUser={user} />
        </div>
    );
}
