'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Loader2 } from 'lucide-react';

const weightSchema = z.object({
    weight: z.coerce.number().min(20, 'Weight must be at least 20kg').max(500, 'Weight must be less than 500kg'),
    date: z.string().optional(),
});

type WeightFormValues = z.infer<typeof weightSchema>;

interface UpdateWeightDialogProps {
    onWeightUpdated: (newWeight: number, history: any[]) => void;
}

export function UpdateWeightDialog({ onWeightUpdated }: UpdateWeightDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, formState: { errors }, reset } = useForm<WeightFormValues>({
        resolver: zodResolver(weightSchema),
        defaultValues: {
            date: new Date().toISOString().split('T')[0]
        }
    });

    const onSubmit = async (data: WeightFormValues) => {
        setIsLoading(true);
        try {
            const res = await fetch('/api/user/weight', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error('Failed to update weight');

            const result = await res.json();
            onWeightUpdated(result.currentWeight, result.weightHistory);
            setIsOpen(false);
            reset();
        } catch (error) {
            console.error(error);
            // Handle error (toast or alert)
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button size="sm" className="gap-2">
                    <PlusCircle className="h-4 w-4" />
                    Update Weight
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Update Weight</DialogTitle>
                    <DialogDescription>
                        Track your progress by adding your current weight.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div suppressHydrationWarning className="grid gap-4 py-4">
                        <div suppressHydrationWarning className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="weight" className="text-right">
                                Weight (kg)
                            </Label>
                            <Input
                                id="weight"
                                type="number"
                                step="0.1"
                                className="col-span-3"
                                {...register('weight')}
                            />
                        </div>
                        {errors.weight && (
                            <p className="text-red-500 text-xs ml-[25%]">{errors.weight.message}</p>
                        )}
                        <div suppressHydrationWarning className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="date" className="text-right">
                                Date
                            </Label>
                            <Input
                                id="date"
                                type="date"
                                className="col-span-3"
                                {...register('date')}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
