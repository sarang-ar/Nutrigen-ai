import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Utensils, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface FoodSpecsSummaryProps {
    dietaryType?: string;
    cuisinePreferences?: string[];
    budget?: string;
    dislikedFoods?: string[];
}

export function FoodSpecsSummary({
    dietaryType,
    cuisinePreferences = [],
    budget,
    dislikedFoods = []
}: FoodSpecsSummaryProps) {
    const hasPreferences = dietaryType || cuisinePreferences.length > 0 || budget || dislikedFoods.length > 0;

    return (
        <Card className="border-primary/10 shadow-sm relative overflow-hidden">
            <div suppressHydrationWarning className="absolute top-0 right-0 p-4 opacity-10">
                <Utensils className="w-24 h-24 text-primary" />
            </div>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xl flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-primary" />
                    Food Specs
                </CardTitle>
                <Link href="/dashboard/profile">
                    <Button variant="ghost" size="sm" className="h-8">
                        Edit <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                </Link>
            </CardHeader>
            <CardContent>
                {hasPreferences ? (
                    <div suppressHydrationWarning className="space-y-2 relative z-10">
                        <div suppressHydrationWarning className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                            <span className="text-sm text-muted-foreground">Diet</span>
                            <span className="font-semibold text-sm">{dietaryType || 'Any'}</span>
                        </div>

                        <div suppressHydrationWarning className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                            <span className="text-sm text-muted-foreground">Budget</span>
                            <span className="font-semibold text-sm">{budget || 'Any'}</span>
                        </div>

                        <div suppressHydrationWarning >
                            <span className="text-xs text-muted-foreground block mb-2">Top Cuisines</span>
                            <div suppressHydrationWarning className="flex flex-wrap gap-1.5">
                                {cuisinePreferences.length > 0 ? (
                                    cuisinePreferences.slice(0, 3).map((c) => (
                                        <Badge key={c} variant="outline" className="text-xs bg-background">
                                            {c}
                                        </Badge>
                                    ))
                                ) : (
                                    <span className="text-xs text-muted-foreground italic">No cuisines selected</span>
                                )}
                                {cuisinePreferences.length > 3 && (
                                    <Badge variant="outline" className="text-xs bg-background">+{cuisinePreferences.length - 3}</Badge>
                                )}
                            </div>
                        </div>

                        {dislikedFoods.length > 0 && (
                            <div suppressHydrationWarning >
                                <span className="text-xs text-muted-foreground block mb-2">Avoid</span>
                                <div suppressHydrationWarning className="flex flex-wrap gap-1.5">
                                    {dislikedFoods.slice(0, 2).map((d) => (
                                        <Badge key={d} variant="destructive" className="text-xs opacity-80">
                                            {d}
                                        </Badge>
                                    ))}
                                    {dislikedFoods.length > 2 && (
                                        <Badge variant="outline" className="text-xs bg-background">+{dislikedFoods.length - 2}</Badge>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div suppressHydrationWarning className="text-center py-6">
                        <p className="text-muted-foreground text-sm mb-4">No food preferences set yet.</p>
                        <Link href="/dashboard/profile">
                            <Button size="sm" variant="outline">Set Preferences</Button>
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
