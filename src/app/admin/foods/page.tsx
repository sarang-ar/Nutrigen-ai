'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Food {
    _id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    servingSize: string;
    category: string;
}

export default function FoodsPage() {
    const [foods, setFoods] = useState<Food[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [editingFood, setEditingFood] = useState<Food | null>(null);
    const { toast } = useToast();

    const fetchFoods = async () => {
        setIsLoading(true);
        try {
            const res = await fetch(`/api/admin/foods?q=${searchQuery}`);
            const data = await res.json();
            if (res.ok) {
                setFoods(data);
            }
        } catch (error) {
            console.error('Failed to fetch foods:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchFoods();
        }, 300);
        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    const handleAddFood = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const foodData = {
            name: formData.get('name'),
            calories: Number(formData.get('calories')),
            protein: Number(formData.get('protein')),
            carbs: Number(formData.get('carbs')),
            fat: Number(formData.get('fat')),
            servingSize: formData.get('servingSize'),
            category: formData.get('category'),
        };

        try {
            const res = await fetch('/api/admin/foods', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(foodData),
            });

            if (res.ok) {
                toast({ title: 'Success', description: 'Food added successfully' });
                setIsAddOpen(false);
                fetchFoods();
            } else {
                toast({ title: 'Error', description: 'Failed to add food', variant: 'destructive' });
            }
        } catch (error) {
            console.error('Failed to add food:', error);
            toast({ title: 'Error', description: 'Failed to add food', variant: 'destructive' });
        }
    };

    const handleEditFood = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!editingFood) return;

        const formData = new FormData(e.currentTarget);
        const foodData = {
            name: formData.get('name'),
            calories: Number(formData.get('calories')),
            protein: Number(formData.get('protein')),
            carbs: Number(formData.get('carbs')),
            fat: Number(formData.get('fat')),
            servingSize: formData.get('servingSize'),
            category: formData.get('category'),
        };

        try {
            const res = await fetch(`/api/admin/foods/${editingFood._id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(foodData),
            });

            if (res.ok) {
                toast({ title: 'Success', description: 'Food updated successfully' });
                setEditingFood(null);
                fetchFoods();
            } else {
                toast({ title: 'Error', description: 'Failed to update food', variant: 'destructive' });
            }
        } catch (error) {
            console.error('Failed to update food:', error);
            toast({ title: 'Error', description: 'Failed to update food', variant: 'destructive' });
        }
    };

    const handleDeleteFood = async (id: string) => {
        try {
            const res = await fetch(`/api/admin/foods/${id}`, {
                method: 'DELETE',
            });

            if (res.ok) {
                toast({ title: 'Success', description: 'Food deleted successfully' });
                fetchFoods();
            } else {
                toast({ title: 'Error', description: 'Failed to delete food', variant: 'destructive' });
            }
        } catch (error) {
            console.error('Failed to delete food:', error);
            toast({ title: 'Error', description: 'Failed to delete food', variant: 'destructive' });
        }
    };

    return (
        <div suppressHydrationWarning className="space-y-6">
            <div suppressHydrationWarning className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Food Management</h1>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Add Food
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Food</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleAddFood} className="space-y-4">
                            <Input name="name" placeholder="Food Name" required />
                            <div suppressHydrationWarning className="grid grid-cols-2 gap-4">
                                <Input name="calories" type="number" placeholder="Calories" required />
                                <Input name="servingSize" placeholder="Serving Size (e.g. 100g)" required />
                            </div>
                            <div suppressHydrationWarning className="grid grid-cols-3 gap-4">
                                <Input name="protein" type="number" step="0.1" placeholder="Protein (g)" required />
                                <Input name="carbs" type="number" step="0.1" placeholder="Carbs (g)" required />
                                <Input name="fat" type="number" step="0.1" placeholder="Fat (g)" required />
                            </div>
                            <Input name="category" placeholder="Category (e.g. Vegetables)" required />
                            <DialogFooter>
                                <Button type="submit">Save Food</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div suppressHydrationWarning className="flex items-center space-x-2">
                <Input
                    placeholder="Search foods..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="max-w-sm"
                />
            </div>

            <div suppressHydrationWarning className="rounded-md border">
                <table className="w-full text-sm">
                    <thead className="bg-muted/50 border-b">
                        <tr className="text-left">
                            <th className="p-4 font-medium">Name</th>
                            <th className="p-4 font-medium">Calories</th>
                            <th className="p-4 font-medium">Macros (P/C/F)</th>
                            <th className="p-4 font-medium">Serving</th>
                            <th className="p-4 font-medium">Category</th>
                            <th className="p-4 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {isLoading ? (
                            <tr>
                                <td colSpan={6} className="p-4 text-center text-muted-foreground">Loading...</td>
                            </tr>
                        ) : foods.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="p-4 text-center text-muted-foreground">No foods found.</td>
                            </tr>
                        ) : (
                            foods.map((food) => (
                                <tr key={food._id} className="border-b last:border-0 hover:bg-muted/50 transition-colors">
                                    <td className="p-4 font-medium">{food.name}</td>
                                    <td className="p-4">{food.calories}</td>
                                    <td className="p-4 text-muted-foreground">
                                        {food.protein}g / {food.carbs}g / {food.fat}g
                                    </td>
                                    <td className="p-4">{food.servingSize}</td>
                                    <td className="p-4">{food.category}</td>
                                    <td className="p-4 text-right space-x-2">
                                        <Button variant="ghost" size="icon" onClick={() => setEditingFood(food)}>
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Delete Food?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This will permanently delete {food.name} from the database.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteFood(food._id)}>Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Edit Dialog */}
            <Dialog open={!!editingFood} onOpenChange={(open) => !open && setEditingFood(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Food</DialogTitle>
                    </DialogHeader>
                    {editingFood && (
                        <form onSubmit={handleEditFood} className="space-y-4">
                            <Input name="name" defaultValue={editingFood.name} placeholder="Food Name" required />
                            <div suppressHydrationWarning className="grid grid-cols-2 gap-4">
                                <Input name="calories" type="number" defaultValue={editingFood.calories} placeholder="Calories" required />
                                <Input name="servingSize" defaultValue={editingFood.servingSize} placeholder="Serving Size (e.g. 100g)" required />
                            </div>
                            <div suppressHydrationWarning className="grid grid-cols-3 gap-4">
                                <Input name="protein" type="number" step="0.1" defaultValue={editingFood.protein} placeholder="Protein (g)" required />
                                <Input name="carbs" type="number" step="0.1" defaultValue={editingFood.carbs} placeholder="Carbs (g)" required />
                                <Input name="fat" type="number" step="0.1" defaultValue={editingFood.fat} placeholder="Fat (g)" required />
                            </div>
                            <Input name="category" defaultValue={editingFood.category} placeholder="Category (e.g. Vegetables)" required />
                            <DialogFooter>
                                <Button type="submit">Update Food</Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
