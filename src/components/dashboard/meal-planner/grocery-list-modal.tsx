'use client';

import { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, Download, ShoppingCart, CheckCircle2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';


interface GroceryItem {
    name: string;
    quantity: string;
    checked: boolean;
}

interface GroceryCategory {
    name: string;
    items: GroceryItem[];
}

interface GroceryListModalProps {
    isOpen: boolean;
    onClose: () => void;
    plan: any; // Weekly or Daily plan
}

export function GroceryListModal({ isOpen, onClose, plan }: GroceryListModalProps) {
    const [groceryList, setGroceryList] = useState<{ categories: GroceryCategory[] } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const listRef = useRef<HTMLDivElement>(null);

    const generateList = async () => {
        setIsLoading(true);
        setError('');
        try {
            const res = await fetch('/api/meal-plan/grocery', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ plan }),
            });
            const data = await res.json();
            console.log('Grocery List Response:', data); // Debug log

            if (!res.ok) {
                console.error('Grocery List API Error Status:', res.status, data);
                throw new Error(data.error || `Failed to generate list (${res.status})`);
            }

            if (!data || !data.categories || data.categories.length === 0) {
                console.warn('Grocery List Empty:', data);
                setError('No grocery items found in the response.');
            } else {
                setGroceryList(data);
            }


        } catch (err) {
            setError('Failed to connect to server');
        } finally {
            setIsLoading(false);
        }
    };

    const toggleItem = (categoryIndex: number, itemIndex: number) => {
        if (!groceryList) return;
        const newCategories = [...groceryList.categories];
        const category = { ...newCategories[categoryIndex] };
        const items = [...category.items];
        items[itemIndex] = { ...items[itemIndex], checked: !items[itemIndex].checked };
        category.items = items;
        newCategories[categoryIndex] = category;
        setGroceryList({ ...groceryList, categories: newCategories });
    };

    const downloadPDF = async () => {
        if (!listRef.current || !groceryList) return;

        try {
            const canvas = await html2canvas(listRef.current, {
                scale: 2,
                logging: false,
                useCORS: true,
                backgroundColor: '#ffffff'
            } as any);

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const imgWidth = 210;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
            pdf.save('Grocery-List.pdf');
        } catch (err) {
            console.error('PDF generation failed', err);
        }
    };

    // Auto-generate on open if not already generated?
    // User might want to regenerate if plan changes.
    // For now, let's have a button to generate.

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-md max-h-[80vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-primary" />
                        Grocery List
                    </DialogTitle>
                    <DialogDescription>
                        Generate a shopping list from your current meal plan.
                    </DialogDescription>
                </DialogHeader>

                <div suppressHydrationWarning className="flex-1 overflow-y-auto px-1" ref={listRef}>
                    {!groceryList && !isLoading && (
                        <div suppressHydrationWarning className="py-12 text-center text-muted-foreground">
                            <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p>No list generated yet.</p>
                            <Button onClick={generateList} className="mt-4">
                                Generate List
                            </Button>
                        </div>
                    )}

                    {isLoading && (
                        <div suppressHydrationWarning className="py-12 text-center">
                            <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                            <p className="mt-2 text-sm text-muted-foreground">Analyzing ingredients...</p>
                        </div>
                    )}

                    {error && (
                        <div suppressHydrationWarning className="py-8 text-center text-red-500">
                            <p>{error}</p>
                            <Button variant="outline" onClick={generateList} className="mt-2">Try Again</Button>
                        </div>
                    )}

                    {groceryList && (
                        <div suppressHydrationWarning className="space-y-6 py-4">
                            {groceryList.categories.map((category, catIndex) => (
                                <div suppressHydrationWarning key={category.name} className="space-y-2">
                                    <h3 className="font-semibold text-sm text-primary flex items-center gap-2 bg-primary/5 p-2 rounded-lg">
                                        {category.name}
                                        <span className="text-xs text-muted-foreground font-normal ml-auto">
                                            {category.items.filter(i => i.checked).length}/{category.items.length}
                                        </span>
                                    </h3>
                                    <div suppressHydrationWarning className="space-y-1 pl-2">
                                        {category.items.map((item, itemIndex) => (
                                            <div suppressHydrationWarning key={itemIndex}
                                                className={`flex items-start gap-3 p-2 rounded-md transition-colors ${item.checked ? 'opacity-50 line-through bg-muted/30' : 'hover:bg-muted/50'}`}
                                                onClick={() => toggleItem(catIndex, itemIndex)}
                                            >
                                                <Checkbox
                                                    checked={item.checked}
                                                    onCheckedChange={() => toggleItem(catIndex, itemIndex)}
                                                    className="mt-0.5"
                                                />
                                                <div suppressHydrationWarning className="text-sm cursor-pointer select-none">
                                                    <span className="font-medium">{item.name}</span>
                                                    {item.quantity && <span className="text-muted-foreground ml-1">({item.quantity})</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={onClose}>Close</Button>
                    {groceryList && (
                        <Button onClick={downloadPDF} className="gap-2">
                            <Download className="w-4 h-4" /> Download PDF
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
