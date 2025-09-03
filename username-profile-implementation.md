# Username Profile Page Implementation Guide

## Current Authentication Setup Analysis

Your project already has a complete authentication system in place using NextAuth.js v5:

### Existing Authentication Components:
- **AuthContext** (`src/context/authcontext.tsx`): Provides session management with `useAuth` hook
- **Navbar** (`src/components/ui/navbar.tsx`): Uses `useAuth` for user authentication state
- **[username] Route** (`src/app/[username]/page.tsx`): Partially implemented, already imports `useAuth`

## Do You Need useAuth and Session?

**YES, you MUST use both:**

1. **useAuth Hook**: Already imported and should be used to:
   - Get current user session data
   - Check authentication status
   - Access user information (name, email, image)

2. **Session Data**: Essential for:
   - Displaying current user's profile when viewing their own page
   - Comparing current user with the profile being viewed
   - Showing different UI for own profile vs others' profiles

## Implementation Steps

### Step 1: Update the navbar "个人资料" link
Currently links to `/profile`, should link to the user's dynamic route:

```tsx
// In src/components/ui/navbar.tsx, line 112
<DropdownMenuItem asChild>
  <Link href={`/${user?.name || 'profile'}`} className="flex items-center">
    <User className="mr-2 h-4 w-4" />
    <span>个人资料</span>
  </Link>
</DropdownMenuItem>
```

### Step 2: Complete the [username]/page.tsx implementation

```tsx
"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/authcontext";

interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    lastLogin: string;
    createdAt: string;
    updatedAt: string;
}

export default function UserPage() {
    const params = useParams();
    const { session, status } = useAuth();
    const userName = params.username as string;
    const [profileUser, setProfileUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Check if viewing own profile
    const isOwnProfile = session?.user?.name === userName;

    useEffect(() => {
        // If viewing own profile, use session data
        if (isOwnProfile && session?.user) {
            setProfileUser({
                id: session.user.id || '',
                name: session.user.name || '',
                email: session.user.email || '',
                image: session.user.image || undefined,
                role: 'user', // Default role
                lastLogin: new Date().toISOString(),
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
            setLoading(false);
        } else {
            // Fetch other user's public profile data
            fetchUserProfile(userName);
        }
    }, [userName, isOwnProfile, session]);

    const fetchUserProfile = async (username: string) => {
        try {
            setLoading(true);
            // TODO: Replace with actual API endpoint
            const response = await fetch(`/api/users/${username}`);
            if (!response.ok) {
                throw new Error('User not found');
            }
            const userData = await response.json();
            setProfileUser(userData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load user profile');
        } finally {
            setLoading(false);
        }
    };

    if (status === 'loading' || loading) {
        return <div className="flex justify-center p-8">Loading...</div>;
    }

    if (error) {
        return <div className="flex justify-center p-8 text-red-500">Error: {error}</div>;
    }

    if (!profileUser) {
        return <div className="flex justify-center p-8">User not found</div>;
    }

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            {/* Profile Header */}
            <div className="flex items-center gap-6 mb-8">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
                    {profileUser.image ? (
                        <img 
                            src={profileUser.image} 
                            alt={profileUser.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl font-bold">
                            {profileUser.name.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
                <div>
                    <h1 className="text-3xl font-bold mb-2">{profileUser.name}</h1>
                    <p className="text-gray-600 mb-2">{profileUser.email}</p>
                    {isOwnProfile && (
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            Your Profile
                        </span>
                    )}
                </div>
            </div>

            {/* Profile Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="md:col-span-2">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-4">About</h2>
                        <p className="text-gray-700">
                            Welcome to {profileUser.name}'s profile page.
                        </p>
                        {/* Add more profile content here */}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-semibold mb-2">Profile Info</h3>
                        <div className="space-y-2 text-sm">
                            <p><strong>Role:</strong> {profileUser.role}</p>
                            <p><strong>Joined:</strong> {new Date(profileUser.createdAt).toLocaleDateString()}</p>
                            <p><strong>Last Login:</strong> {new Date(profileUser.lastLogin).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {isOwnProfile && (
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
                                Edit Profile
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
```

### Step 3: Create the API endpoint for fetching user profiles

Create `src/app/api/users/[username]/route.ts`:

```tsx
import { NextRequest, NextResponse } from 'next/server';

// Mock data - replace with actual database queries
const mockUsers: Record<string, any> = {
    // Add mock user data as needed
};

export async function GET(
    request: NextRequest,
    { params }: { params: { username: string } }
) {
    try {
        const username = params.username;
        
        // TODO: Replace with actual database query
        // const user = await db.user.findUnique({
        //     where: { name: username },
        //     select: {
        //         id: true,
        //         name: true,
        //         email: true,
        //         image: true,
        //         role: true,
        //         createdAt: true,
        //         updatedAt: true,
        //         // Don't expose sensitive data
        //     }
        // });

        const user = mockUsers[username];

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(user);
    } catch (error) {
        console.error('Error fetching user:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
```

### Step 4: Add proper TypeScript types (optional but recommended)

Create `src/types/user.ts`:

```tsx
export interface User {
    id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    lastLogin: string;
    createdAt: string;
    updatedAt: string;
}
```

## Key Points

1. **Authentication Required**: Yes, use `useAuth` hook to access session data
2. **Session Usage**: Essential for comparing current user with profile being viewed
3. **Dynamic Routing**: The `[username]` folder structure is already correct
4. **Navbar Update**: Change the "个人资料" link from `/profile` to `/${user?.name}`
5. **API Endpoint**: Create `/api/users/[username]` for fetching user profiles
6. **Permission Logic**: Show different UI for own profile vs. others' profiles

## Next Steps After Implementation

1. Set up your database schema for user profiles
2. Implement the actual API endpoint with database queries
3. Add profile editing functionality for own profiles
4. Add privacy settings for what information is public
5. Consider adding features like user posts, achievements, etc.

The foundation is already there - you just need to complete the implementation!