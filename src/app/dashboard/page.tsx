import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import connectToDatabase from '@/lib/db';
import User from '@/models/User';
import { calculateBMI, calculateBMR, calculateTDEE, getBMICategory } from '@/lib/calculations';
import { HealthSummary } from '@/components/dashboard/health-summary';
import { MacroChart } from '@/components/dashboard/charts/macro-chart';
import { CalorieChart } from '@/components/dashboard/charts/calorie-chart';
import { WeightTracker } from '@/components/dashboard/progress/weight-tracker';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { FoodSpecsSummary } from '@/components/dashboard/food-specs-summary';
import { RecentPlans } from '@/components/dashboard/recent-plans';
import { redirect } from 'next/navigation';

async function getUser() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    if (!token) return null;

    try {
        const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
        await connectToDatabase();
        const user = await User.findById(decoded.userId);
        return user;
    } catch (error) {
        return null;
    }
}

export default async function DashboardPage() {
    const user = await getUser();

    if (!user) {
        redirect('/login');
    }

    // Default values if profile is incomplete
    const height = user.height || 170;
    const weight = user.weight || 70;
    const age = user.age || 25;
    const gender = user.gender || 'Male';
    const activityLevel = user.activityLevel || 'Moderately Active';

    const bmi = calculateBMI(height, weight);
    const { category } = getBMICategory(bmi);
    const bmr = calculateBMR(age, gender, weight, height);
    const tdee = calculateTDEE(bmr, activityLevel);

    // Use user's selected goal, or deduce reasonable default based on BMI
    let goal = user.goal;

    if (!goal) {
        if (bmi > 25) goal = "Weight Loss";
        else if (bmi < 18.5) goal = "Muscle Gain"; // aligned with schema enum
        else goal = "Maintenance";
    }

    return (
        <div suppressHydrationWarning className="space-y-8">
            <div suppressHydrationWarning>
                <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-gray-50">
                    Hello, <span className="text-primary">{user.name.split(' ')[0]}</span> 👋
                </h1>
                <p className="text-muted-foreground mt-2">
                    Here&apos;s your daily nutrition and health overview.
                </p>
            </div>

            <HealthSummary
                bmi={bmi}
                bmiCategory={category}
                dailyCalories={tdee}
                weight={weight}
                goal={goal}
            />

            <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div suppressHydrationWarning className="col-span-4 lg:col-span-5 space-y-4">
                    <div suppressHydrationWarning className="grid gap-4 md:grid-cols-2">
                        <MacroChart />
                        <CalorieChart />
                    </div>
                    <WeightTracker height={user.height || 170} goal={goal} />
                </div>
                <div suppressHydrationWarning className="col-span-4 lg:col-span-2 space-y-4">
                    <FoodSpecsSummary
                        dietaryType={user.dietaryType}
                        cuisinePreferences={user.cuisinePreferences}
                        budget={user.budget}
                        dislikedFoods={user.dislikedFoods}
                    />
                    <QuickActions />
                    <RecentPlans />
                </div>
            </div>
        </div>
    );
}
