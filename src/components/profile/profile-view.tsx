import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Ruler, Weight as WeightIcon, Activity, FileText, Target, Calendar, Utensils } from 'lucide-react';

interface ProfileViewProps {
    user: any;
    onEdit: () => void;
}

export function ProfileView({ user, onEdit }: ProfileViewProps) {
    const details = [
        { label: 'Age', value: user.age, icon: Calendar },
        { label: 'Gender', value: user.gender, icon: User },
        { label: 'Height', value: `${user.height} cm`, icon: Ruler },
        { label: 'Weight', value: `${user.weight} kg`, icon: WeightIcon },
        { label: 'Activity Level', value: user.activityLevel, icon: Activity },
        { label: 'Goal', value: user.goal || 'Not Set', icon: Target },
    ];

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div suppressHydrationWarning >
                    <CardTitle className="text-2xl">Your Profile</CardTitle>
                    <CardDescription>View and manage your personal details.</CardDescription>
                </div>
                <Button onClick={onEdit} variant="outline" size="sm">
                    Edit Profile
                </Button>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {details.map((item) => (
                        <div suppressHydrationWarning key={item.label} className="flex items-center space-x-4 p-3 rounded-lg bg-muted/50">
                            <div suppressHydrationWarning className="p-2 bg-background rounded-full shadow-sm">
                                <item.icon className="w-5 h-5 text-primary" />
                            </div>
                            <div suppressHydrationWarning >
                                <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                                <p className="text-lg font-semibold">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div suppressHydrationWarning className="space-y-4">
                    <div suppressHydrationWarning >
                        <h4 className="flex items-center text-sm font-semibold mb-2">
                            <FileText className="w-4 h-4 mr-2" />
                            Medical Conditions
                        </h4>
                        <div suppressHydrationWarning className="flex flex-wrap gap-2">
                            {user.medicalConditions && user.medicalConditions.length > 0 ? (
                                user.medicalConditions.map((cond: string) => (
                                    <span key={cond} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                                        {cond}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-muted-foreground italic">None listed</span>
                            )}
                        </div>
                    </div>

                    <div suppressHydrationWarning >
                        <h4 className="flex items-center text-sm font-semibold mb-2">
                            <FileText className="w-4 h-4 mr-2" />
                            Allergies
                        </h4>
                        <div suppressHydrationWarning className="flex flex-wrap gap-2">
                            {user.allergies && user.allergies.length > 0 ? (
                                user.allergies.map((allergy: string) => (
                                    <span key={allergy} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                                        {allergy}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-muted-foreground italic">None listed</span>
                            )}
                        </div>
                    </div>

                    <div suppressHydrationWarning className="pt-4 border-t">
                        <h4 className="flex items-center text-sm font-semibold mb-3">
                            <Utensils className="w-4 h-4 mr-2" />
                            Food Preferences
                        </h4>
                        <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div suppressHydrationWarning >
                                <p className="text-xs text-muted-foreground mb-1">Dietary Type</p>
                                <p className="font-medium">{user.dietaryType || 'Not specified'}</p>
                            </div>
                            <div suppressHydrationWarning >
                                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                                <p className="font-medium">{user.budget || 'Not specified'}</p>
                            </div>

                            <div suppressHydrationWarning className="col-span-full">
                                <p className="text-xs text-muted-foreground mb-2">Disliked Foods</p>
                                <div suppressHydrationWarning className="flex flex-wrap gap-2">
                                    {user.dislikedFoods && user.dislikedFoods.length > 0 ? (
                                        user.dislikedFoods.map((item: string) => (
                                            <span key={item} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300">
                                                {item}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-sm text-muted-foreground italic">None listed</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
