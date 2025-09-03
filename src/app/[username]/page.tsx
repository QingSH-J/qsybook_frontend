"use client";

import { useState } from "react";
import { useParams} from "next/navigation";
import { useAuth } from "@/context/authcontext";
import { useEffect } from "react";

interface User{
    id: string;
    image?: string;
    email: string;
    username: string | null | undefined;
    role: string;
    lastLogin: string;
    createdAt: string;
    updatedAt: string;
}

export default function UserPage(){
    const params = useParams();
    const urlUserName = params.username as string; // URL 中的用户名（可能是其他用户）
    const { session, status } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // 修复：直接从 session 获取当前用户信息
    const currentUser = session?.user;
    const isOwnProfile = status === "authenticated" && currentUser;

    useEffect(() => {
        console.log('UserPage Debug:', {
            urlUserName,
            status,
            currentUser: currentUser?.name,
            isOwnProfile
        });

        const fetchUserData = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // 修复：如果用户已登录，直接使用 session 数据显示自己的资料
                if (isOwnProfile && currentUser) {
                    console.log('Displaying current user profile from session');
                    setUser({
                        id: currentUser.id || '',
                        username: currentUser.name,
                        email: currentUser.email || '',
                        role: currentUser.role || 'user',
                        image: currentUser.image || '',
                        lastLogin: '', 
                        createdAt: '', 
                        updatedAt: ''  
                    });
                } else if (urlUserName) {
                    // 如果用户未登录或访问其他用户资料，从 API 获取
                    console.log('Fetching user data from API for:', urlUserName);
                    const response = await fetch(`http://localhost:8080/api/users/${urlUserName}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    });

                    if (!response.ok) {
                        if (response.status === 404) {
                            throw new Error('User not found');
                        }
                        throw new Error(`Failed to fetch user data: ${response.status}`);
                    }

                    const data = await response.json();
                    setUser({
                        id: data.id || '',
                        email: data.email || '',
                        username: data.username || data.name || null,
                        role: data.role || 'user',
                        image: data.image || data.img || '',
                        lastLogin: data.lastLogin || '',
                        createdAt: data.createdAt || '',
                        updatedAt: data.updatedAt || ''
                    });
                } else {
                    // 如果没有 URL 用户名且用户未登录，提示登录
                    throw new Error('Please log in to view your profile');
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
                setError(error instanceof Error ? error.message : 'Failed to load user data');
            } finally {
                setLoading(false);
            }
        };

        // 只有在认证状态确定时才执行
        if (status !== "loading") {
            fetchUserData();
        }
    }, [urlUserName, currentUser, status, isOwnProfile]);

    // 修复：在认证加载期间显示加载状态
    if (status === "loading" || loading){
        return (
            <div className="container mx-auto p-6 max-w-4xl">
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
                    <div className="ml-4">
                        <p className="text-gray-600">
                            {status === "loading" ? "Checking authentication..." : "Loading profile..."}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (error){
        return (
            <div className="container mx-auto p-6 max-w-4xl">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <h2 className="text-xl font-semibold text-red-800 mb-2">Error</h2>
                    <p className="text-red-600">{error}</p>
                    {/* 添加调试信息 */}
                    <details className="mt-4 text-left">
                        <summary className="cursor-pointer text-sm text-gray-600">Debug Info</summary>
                        <pre className="mt-2 text-xs bg-gray-100 p-2 rounded">
                            {JSON.stringify({
                                urlUserName,
                                status,
                                hasSession: !!session,
                                sessionUser: session?.user,
                                isOwnProfile
                            }, null, 2)}
                        </pre>
                    </details>
                </div>
            </div>
        );
    }

    if (!user){
        return (
            <div className="container mx-auto p-6 max-w-4xl">
                <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">User not found</h2>
                    <p className="text-gray-600">The user profile you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            {/* 添加调试信息（开发时可见） */}
            {process.env.NODE_ENV === 'development' && (
                <div className="mb-4 p-2 bg-gray-100 rounded text-xs">
                    <strong>Debug:</strong> Own Profile: {isOwnProfile.toString()}, 
                    Session User: {session?.user?.name}, 
                    URL User: {urlUserName}
                </div>
            )}
            
            {/* Profile Header */}
            <div className="flex items-center gap-6 mb-8">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
                    {user.image ? (
                        <img 
                            src={user.image} 
                            alt={user.username || 'User avatar'}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-600">
                            {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                        </div>
                    )}
                </div>
                <div>
                    <h1 className="text-3xl font-bold mb-2">{user.username || 'Unknown User'}</h1>
                    <p className="text-gray-600 mb-2">{user.email}</p>
                    {isOwnProfile && (
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                            Your Profile
                        </span>
                    )}
                </div>
            </div>

            {/* 其余的 JSX 保持不变... */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <div className="bg-white p-6 rounded-lg shadow">
                        <h2 className="text-xl font-semibold mb-4">About</h2>
                        <p className="text-gray-700">
                            Welcome to {user.username || 'this user'}'s profile page.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow">
                        <h3 className="font-semibold mb-2">Profile Info</h3>
                        <div className="space-y-2 text-sm">
                            <p><strong>Role:</strong> {user.role}</p>
                            {user.createdAt && (
                                <p><strong>Joined:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                            )}
                            {user.lastLogin && (
                                <p><strong>Last Login:</strong> {new Date(user.lastLogin).toLocaleDateString()}</p>
                            )}
                        </div>
                    </div>

                    {isOwnProfile && (
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
                                Edit Profile
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}