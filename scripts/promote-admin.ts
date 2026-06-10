import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env.local') });

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

// User Model Definition (to avoid import issues in script)
const UserSchema = new mongoose.Schema({
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { strict: false });

const User = mongoose.models.User || mongoose.model('User', UserSchema);

async function promoteToAdmin(email: string) {
    try {
        await mongoose.connect(MONGODB_URI as string);
        console.log('Connected to database');

        const user = await User.findOneAndUpdate(
            { email: email },
            { role: 'admin' },
            { new: true }
        );

        if (!user) {
            console.log(`User with email ${email} not found.`);
        } else {
            console.log(`Successfully promoted ${email} to admin.`);
            console.log('New role:', user.role);
        }

    } catch (error) {
        console.error('Error promoting user:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from database');
    }
}

const email = process.argv[2];

if (!email) {
    console.log('Please provide an email address.');
    console.log('Usage: npx tsx scripts/promote-admin.ts <email>');
    process.exit(1);
}

promoteToAdmin(email);
