"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import { ChevronUp, ChevronDown, MessageSquare, Share, Bookmark, MoreHorizontal } from "lucide-react";

type PostWithoutContent = {
    id: number;
    title: string;
    authorname: string;
    createdAt: string;
}

type Post = PostWithoutContent & {
    content?: string;
    upvotes?: number;
    downvotes?: number;
    comments?: number;
    subreddit?: string;
}

function formatTimeAgo(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 30) return `${diffInDays}d ago`;
    const diffInMonths = Math.floor(diffInDays / 30);
    return `${diffInMonths}mo ago`;
}

function PostCard({ post }: { post: Post }) {
    const [userVote, setUserVote] = useState<'up' | 'down' | null>(null);
    const netScore = (post.upvotes || 0) - (post.downvotes || 0);

    const handleVote = (voteType: 'up' | 'down') => {
        if (userVote === voteType) {
            setUserVote(null);
        } else {
            setUserVote(voteType);
        }
    };

    return (
        <div className="bg-white border border-gray-300 rounded-md hover:border-gray-400 transition-colors">
            <div className="flex">
                {/* Vote section */}
                <div className="flex flex-col items-center p-2 sm:p-3 bg-gray-50 rounded-l-md min-w-[50px]">
                    <button
                        onClick={() => handleVote('up')}
                        className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                            userVote === 'up' ? 'text-orange-500' : 'text-gray-400'
                        }`}
                    >
                        <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <span className={`text-xs font-bold ${
                        userVote === 'up' ? 'text-orange-500' : 
                        userVote === 'down' ? 'text-blue-500' : 'text-gray-700'
                    }`}>
                        {netScore > 999 ? `${(netScore / 1000).toFixed(1)}k` : netScore}
                    </span>
                    <button
                        onClick={() => handleVote('down')}
                        className={`p-1 rounded hover:bg-gray-200 transition-colors ${
                            userVote === 'down' ? 'text-blue-500' : 'text-gray-400'
                        }`}
                    >
                        <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                </div>

                {/* Content section */}
                <div className="flex-1 p-2 sm:p-3">
                    {/* Post meta info */}
                    <div className="flex items-center text-xs text-gray-600 mb-2 flex-wrap">
                        {post.subreddit && (
                            <>
                                <Link href="#" className="font-bold hover:underline">
                                    {post.subreddit}
                                </Link>
                                <span className="mx-1">•</span>
                            </>
                        )}
                        <span>Posted by </span>
                        <Link href="#" className="hover:underline">
                            {post.authorname}
                        </Link>
                        <span className="mx-1">•</span>
                        <span>{formatTimeAgo(post.createdAt)}</span>
                    </div>

                    {/* Post title */}
                    <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 hover:text-blue-600 cursor-pointer line-clamp-2">
                        {post.title}
                    </h3>

                    {/* Action buttons */}
                    <div className="flex items-center space-x-2 sm:space-x-4 text-gray-500 overflow-x-auto">
                        <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded text-xs whitespace-nowrap">
                            <MessageSquare className="w-4 h-4" />
                            <span className="hidden xs:inline">{post.comments || 0} Comments</span>
                            <span className="xs:hidden">{post.comments || 0}</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded text-xs whitespace-nowrap">
                            <Share className="w-4 h-4" />
                            <span className="hidden sm:inline">Share</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded text-xs whitespace-nowrap">
                            <Bookmark className="w-4 h-4" />
                            <span className="hidden sm:inline">Save</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:bg-gray-100 px-2 py-1 rounded text-xs">
                            <MoreHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ForumPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [sortBy, setSortBy] = useState<'hot' | 'new' | 'top'>('hot');

    useEffect(() => {
        const fetchPosts = async () => {
            setIsLoading(true);
            setError('');
            try {
                const response = await axios.get<PostWithoutContent[]>('http://localhost:8080/api/posts', {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
                    }
                });
                setPosts(response.data);
            } catch (err) {
                console.error('完整错误对象:', err);
                console.error('错误响应:', err.response);
                console.error('状态码:', err.response?.status);
                console.error('响应数据:', err.response?.data);
                console.error('错误消息:', err.message);
                
                if (err.response?.status === 403) {
                    setError('访问被拒绝，请检查登录状态');
                } else if (err.code === 'NETWORK_ERROR' || !err.response) {
                    setError('网络连接失败，请检查后端服务是否启动');
                } else {
                    setError('获取帖子失败：' + (err.response?.data?.message || err.message));
                }
            } finally {
                setIsLoading(false);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-5xl mx-auto px-4 py-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                        <h1 className="text-2xl font-bold text-gray-900">Forum</h1>
                        
                        {/* Sort options */}
                        <div className="flex bg-white border border-gray-300 rounded-md">
                            {(['hot', 'new', 'top'] as const).map((sort) => (
                                <button
                                    key={sort}
                                    onClick={() => setSortBy(sort)}
                                    className={`px-3 sm:px-4 py-2 text-sm font-medium capitalize transition-colors ${
                                        sortBy === sort 
                                            ? 'bg-blue-500 text-white' 
                                            : 'text-gray-700 hover:bg-gray-50'
                                    } ${sort === 'hot' ? 'rounded-l-md' : sort === 'top' ? 'rounded-r-md' : ''}`}
                                >
                                    {sort}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Button asChild>
                        <Link href="/community/forum/new">
                            <span className="hidden sm:inline">Create Post</span>
                            <span className="sm:hidden">New</span>
                        </Link>
                    </Button>
                </div>

                {/* Main content */}
                <div className="flex flex-col lg:flex-row gap-6">
                    {/* Posts feed */}
                    <div className="flex-1">
                        {isLoading ? (
                            <div className="text-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
                                <p className="mt-4 text-gray-600">Loading posts...</p>
                            </div>
                        ) : error ? (
                            <div className="bg-red-50 border border-red-200 rounded-md p-4 text-center">
                                <p className="text-red-700">{error}</p>
                                <Button 
                                    onClick={() => window.location.reload()} 
                                    variant="outline" 
                                    className="mt-2"
                                >
                                    Try Again
                                </Button>
                            </div>
                        ) : posts.length === 0 ? (
                            <div className="bg-white border border-gray-300 rounded-md p-8 text-center">
                                <p className="text-gray-600 mb-4">No posts yet. Be the first to start a discussion!</p>
                                <Button asChild>
                                    <Link href="/community/forum/new">
                                        Create First Post
                                    </Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {posts.map((post) => (
                                    <PostCard key={post.id} post={post} />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-80 space-y-4">
                        {/* Community info */}
                        <div className="bg-white border border-gray-300 rounded-md p-4">
                            <h3 className="font-bold text-gray-900 mb-3">About Community</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                Welcome to our forum! Share your thoughts, ask questions, and connect with the community.
                            </p>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Members</span>
                                    <span className="font-medium">12.5k</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Online</span>
                                    <span className="font-medium">234</span>
                                </div>
                            </div>
                        </div>

                        {/* Rules */}
                        <div className="bg-white border border-gray-300 rounded-md p-4">
                            <h3 className="font-bold text-gray-900 mb-3">Rules</h3>
                            <ol className="text-sm text-gray-600 space-y-2">
                                <li>1. Be respectful to all members</li>
                                <li>2. No spam or self-promotion</li>
                                <li>3. Stay on topic</li>
                                <li>4. Use appropriate language</li>
                                <li>5. Search before posting</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}