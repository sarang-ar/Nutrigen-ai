import { FoodPreferenceForm } from '@/components/preferences/food-preference-form';

export default function FoodPreferencesPage() {
    return (
        <div suppressHydrationWarning className="container max-w-4xl py-10">
            <div suppressHydrationWarning className="mb-8 text-center">
                <h1 className="text-4xl font-heading font-bold mb-4">Let's Talk Food 🥗</h1>
                <p className="text-xl text-muted-foreground">
                    Tell us what you love (and what you don't) so we can plan meals you'll actually enjoy.
                </p>
            </div>
            <FoodPreferenceForm />
        </div>
    );
}
