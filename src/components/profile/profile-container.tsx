'use client';

import { useState } from 'react';
import { ProfileView } from '@/components/profile/profile-view';
import { ProfileForm } from '@/components/profile/profile-form';

interface ProfileContainerProps {
    initialUser: any;
}

export function ProfileContainer({ initialUser }: ProfileContainerProps) {
    const [isEditing, setIsEditing] = useState(!initialUser || !initialUser.height); // Default to edit if no profile data

    const handleEdit = () => setIsEditing(true);
    const handleCancel = () => setIsEditing(false);

    // When profile is saved, we can either reload the page (simple) or update state.
    // ProfileForm currently redirects/refreshes, which works well.
    const handleSuccess = () => {
        setIsEditing(false);
        // Page refresh is handled by the form component
    };

    if (isEditing) {
        return (
            <div suppressHydrationWarning className="space-y-4">
                {initialUser && initialUser.height && (
                    <div suppressHydrationWarning className="flex justify-end max-w-2xl mx-auto">
                        <button
                            onClick={handleCancel}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            Cancel Editing
                        </button>
                    </div>
                )}
                <ProfileForm
                    initialData={initialUser}
                    onCancel={initialUser && initialUser.height ? handleCancel : undefined}
                />
            </div>
        );
    }

    return <ProfileView user={initialUser} onEdit={handleEdit} />;
}
