'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2, ChevronRight, ChevronLeft, Check, Plus, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
    age: z.coerce.number().min(18, 'Must be at least 18').max(120),
    gender: z.enum(['Male', 'Female', 'Other']),
    height: z.coerce.number().min(50).max(300),
    weight: z.coerce.number().min(20).max(500),
    activityLevel: z.enum(['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active']),
    medicalConditions: z.array(z.string()),
    allergies: z.array(z.string()),
    goal: z.enum(['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss']),
    dietaryType: z.enum(['Vegetarian', 'Non-Vegetarian', 'Vegan']).optional(),
    budget: z.enum(['Low', 'Medium', 'High']).optional(),
    dislikedFoods: z.array(z.string()).optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const STEPS = [
    { id: 1, title: 'Basic Info', description: 'Tell us about yourself' },
    { id: 2, title: 'Activity', description: 'How active are you?' },
    { id: 3, title: 'Health', description: 'Any conditions or allergies?' },
    { id: 4, title: 'Goal', description: 'What do you want to achieve?' },
    { id: 5, title: 'Food Specs', description: 'Diet, Cuisines & Budget' },
];

interface ProfileFormProps {
    initialData?: any;
    onCancel?: () => void;
}

export function ProfileForm({ initialData, onCancel }: ProfileFormProps) {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            age: initialData?.age || 25,
            gender: ['Male', 'Female', 'Other'].includes(initialData?.gender) ? initialData.gender : 'Male',
            height: initialData?.height || 170,
            weight: initialData?.weight || 70,
            activityLevel: ['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active'].includes(initialData?.activityLevel) ? initialData.activityLevel : 'Moderately Active',
            medicalConditions: initialData?.medicalConditions || [],
            allergies: initialData?.allergies || [],
            goal: ['Weight Loss', 'Muscle Gain', 'Maintenance', 'Fat Loss'].includes(initialData?.goal) ? initialData.goal : 'Maintenance',
            dietaryType: ['Vegetarian', 'Non-Vegetarian', 'Vegan'].includes(initialData?.dietaryType) ? initialData.dietaryType : 'Non-Vegetarian',
            budget: ['Low', 'Medium', 'High'].includes(initialData?.budget) ? initialData.budget : 'Medium',
            dislikedFoods: initialData?.dislikedFoods || [],
        },
        mode: 'onChange',
    });

    const { register, handleSubmit, formState: { errors }, trigger, setValue, watch } = form;

    // Helper state for dislikes input
    const [newDislike, setNewDislike] = useState('');



    const addDislike = () => {
        const current = watch('dislikedFoods') || [];
        if (newDislike.trim() && !current.includes(newDislike.trim())) {
            setValue('dislikedFoods', [...current, newDislike.trim()]);
            setNewDislike('');
        }
    };

    const removeDislike = (item: string) => {
        const current = watch('dislikedFoods') || [];
        setValue('dislikedFoods', current.filter(i => i !== item));
    };

    const nextStep = async () => {
        let isValid = false;
        if (step === 1) {
            isValid = await trigger(['age', 'gender', 'height', 'weight']);
        } else if (step === 2) {
            isValid = await trigger(['activityLevel']);
        } else if (step === 3) {
            isValid = true; // Medical/Allergies are optional/arrays
        } else if (step === 4) {
            isValid = await trigger(['goal']);
        } else {
            // Step 5
            isValid = await trigger(['dietaryType', 'budget', 'dislikedFoods']);
        }

        if (isValid) {
            setStep((prev) => Math.min(prev + 1, STEPS.length));
        }
    };

    const prevStep = () => {
        setStep((prev) => Math.max(prev - 1, 1));
    };

    const onSubmit = async (data: ProfileFormValues) => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to update profile');
            }

            router.push('/dashboard');
            router.refresh();
        } catch (error: any) {
            console.error('Profile update error:', error);
            alert(`Error: ${error.message}`); // Simple alert for debugging since we can't see console
        } finally {
            setIsLoading(false);
        }
    };

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? 50 : -50,
            opacity: 0,
        }),
    };

    return (
        <Card className="w-full max-w-2xl mx-auto shadow-lg border-primary/10">
            <CardHeader>
                <div suppressHydrationWarning className="flex justify-between items-center mb-4">
                    {STEPS.map((s, i) => (
                        <div suppressHydrationWarning key={s.id} className="flex flex-col items-center relative z-10">
                            <div suppressHydrationWarning className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${step >= s.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                    }`}
                            >
                                {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <span className="text-xs mt-2 text-muted-foreground hidden sm:block">{s.title}</span>
                        </div>
                    ))}
                    <div suppressHydrationWarning className="absolute top-[4.5rem] left-0 w-full h-0.5 bg-muted -z-0" />
                    {/* Progress bar logic could be added here for better visual */}
                </div>
                <CardTitle>{STEPS[step - 1].title}</CardTitle>
                <CardDescription>{STEPS[step - 1].description}</CardDescription>
            </CardHeader>
            <CardContent>
                <form id="profile-form" onSubmit={handleSubmit(onSubmit)}>
                    <AnimatePresence mode="wait" custom={step}>
                        <motion.div suppressHydrationWarning key={step}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                        >
                            {step === 1 && (
                                <div suppressHydrationWarning className="grid gap-4 sm:grid-cols-2">
                                    <div suppressHydrationWarning className="space-y-2">
                                        <Label htmlFor="age">Age</Label>
                                        <Input id="age" type="number" {...register('age')} />
                                        {errors.age && <p className="text-xs text-destructive">{errors.age.message}</p>}
                                    </div>
                                    <div suppressHydrationWarning className="space-y-2">
                                        <Label htmlFor="gender">Gender</Label>
                                        <Select onValueChange={(val: string) => setValue('gender', val as any)} defaultValue={watch('gender')}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select gender" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Male">Male</SelectItem>
                                                <SelectItem value="Female">Female</SelectItem>
                                                <SelectItem value="Other">Other</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div suppressHydrationWarning className="space-y-2">
                                        <Label htmlFor="height">Height (cm)</Label>
                                        <Input id="height" type="number" {...register('height')} />
                                        {errors.height && <p className="text-xs text-destructive">{errors.height.message}</p>}
                                    </div>
                                    <div suppressHydrationWarning className="space-y-2">
                                        <Label htmlFor="weight">Weight (kg)</Label>
                                        <Input id="weight" type="number" {...register('weight')} />
                                        {errors.weight && <p className="text-xs text-destructive">{errors.weight.message}</p>}
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div suppressHydrationWarning className="space-y-4">
                                    <Label>Activity Level</Label>
                                    <div suppressHydrationWarning className="grid gap-2">
                                        {['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active'].map((level) => (
                                            <div suppressHydrationWarning key={level}
                                                className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-primary ${watch('activityLevel') === level ? 'border-primary bg-primary/5' : ''
                                                    }`}
                                                onClick={() => setValue('activityLevel', level as any)}
                                            >
                                                <div suppressHydrationWarning className="flex items-center justify-between">
                                                    <span className="font-medium">{level}</span>
                                                    {watch('activityLevel') === level && <Check className="w-4 h-4 text-primary" />}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div suppressHydrationWarning className="space-y-6">
                                    <div suppressHydrationWarning className="space-y-4">
                                        <Label>Medical Conditions</Label>
                                        <div suppressHydrationWarning className="grid grid-cols-2 gap-2">
                                            {['Diabetes', 'Hypertension', 'Thyroid', 'PCOS', 'None'].map((item) => (
                                                <div suppressHydrationWarning key={item} className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={item}
                                                        checked={watch('medicalConditions')?.includes(item)}
                                                        onCheckedChange={(checked: boolean) => {
                                                            const current = watch('medicalConditions') || [];
                                                            if (checked) {
                                                                setValue('medicalConditions', [...current, item]);
                                                            } else {
                                                                setValue('medicalConditions', current.filter((c) => c !== item));
                                                            }
                                                        }}
                                                    />
                                                    <Label htmlFor={item}>{item}</Label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div suppressHydrationWarning className="space-y-4">
                                        <Label>Allergies</Label>
                                        <div suppressHydrationWarning className="grid grid-cols-2 gap-2">
                                            {['Peanuts', 'Dairy', 'Gluten', 'Shellfish', 'Soy', 'None'].map((item) => (
                                                <div suppressHydrationWarning key={item} className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`allergy-${item}`}
                                                        checked={watch('allergies')?.includes(item)}
                                                        onCheckedChange={(checked: boolean) => {
                                                            const current = watch('allergies') || [];
                                                            if (checked) {
                                                                setValue('allergies', [...current, item]);
                                                            } else {
                                                                setValue('allergies', current.filter((c) => c !== item));
                                                            }
                                                        }}
                                                    />
                                                    <Label htmlFor={`allergy-${item}`}>{item}</Label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 4 && (
                                <div suppressHydrationWarning className="space-y-4">
                                    <Label>Your Goal</Label>
                                    <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {[
                                            { id: 'Weight Loss', label: 'Weight Loss', desc: 'Lose fat, keep muscle' },
                                            { id: 'Muscle Gain', label: 'Muscle Gain', desc: 'Build lean mass' },
                                            { id: 'Maintenance', label: 'Maintenance', desc: 'Stay healthy' },
                                            { id: 'Fat Loss', label: 'Fat Loss', desc: 'Maximize fat burn' }
                                        ].map((goal) => (
                                            <div suppressHydrationWarning key={goal.id}
                                                className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-primary ${watch('goal') === goal.id ? 'border-primary bg-primary/5' : ''
                                                    }`}
                                                onClick={() => setValue('goal', goal.id as any)}
                                            >
                                                <div suppressHydrationWarning className="flex items-start justify-between">
                                                    <div suppressHydrationWarning >
                                                        <span className="font-medium block">{goal.label}</span>
                                                        <span className="text-xs text-muted-foreground">{goal.desc}</span>
                                                    </div>
                                                    {watch('goal') === goal.id && <Check className="w-4 h-4 text-primary" />}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {step === 5 && (
                                <div suppressHydrationWarning className="space-y-6">
                                    <div suppressHydrationWarning className="space-y-4">
                                        <Label>Dietary Type</Label>
                                        <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                            {['Vegetarian', 'Non-Vegetarian', 'Vegan'].map((type) => (
                                                <div suppressHydrationWarning key={type}
                                                    className={`p-3 border rounded-lg cursor-pointer transition-all hover:border-primary ${watch('dietaryType') === type ? 'border-primary bg-primary/5' : ''}`}
                                                    onClick={() => setValue('dietaryType', type as any)}
                                                >
                                                    <div suppressHydrationWarning className="flex justify-between items-center">
                                                        <span className="text-sm font-medium">{type}</span>
                                                        {watch('dietaryType') === type && <Check className="w-4 h-4 text-primary" />}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>



                                    <div suppressHydrationWarning className="space-y-4">
                                        <Label>Budget</Label>
                                        <div suppressHydrationWarning className="grid grid-cols-3 gap-2">
                                            {['Low', 'Medium', 'High'].map((budget) => (
                                                <div suppressHydrationWarning key={budget}
                                                    className={`p-3 border rounded-lg cursor-pointer text-center transition-all hover:border-primary ${watch('budget') === budget ? 'border-primary bg-primary/5' : ''}`}
                                                    onClick={() => setValue('budget', budget as any)}
                                                >
                                                    <span className="text-sm font-medium">{budget}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div suppressHydrationWarning className="space-y-2">
                                        <Label>Dislikes / Allergens</Label>
                                        <div suppressHydrationWarning className="flex gap-2">
                                            <Input
                                                placeholder="Add dislike..."
                                                value={newDislike}
                                                onChange={(e) => setNewDislike(e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addDislike())}
                                            />
                                            <Button type="button" size="icon" variant="outline" onClick={addDislike}>
                                                <Plus className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        <div suppressHydrationWarning className="flex flex-wrap gap-2 mt-2">
                                            {watch('dislikedFoods')?.map((item) => (
                                                <Badge key={item} variant="secondary" className="gap-1 pr-1">
                                                    {item}
                                                    <X className="w-3 h-3 cursor-pointer hover:text-destructive" onClick={() => removeDislike(item)} />
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </form>
            </CardContent>
            <CardFooter className="flex justify-between">
                <div suppressHydrationWarning className="flex space-x-2">
                    <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Back
                    </Button>
                    {onCancel && (
                        <Button variant="ghost" type="button" onClick={onCancel}>
                            Cancel
                        </Button>
                    )}
                </div>
                {step < STEPS.length ? (
                    <Button onClick={nextStep} variant="gradient">
                        Next
                        <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                ) : (
                    <Button onClick={handleSubmit(onSubmit)} variant="gradient" disabled={isLoading}>
                        {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                        Save Profile
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
