"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function Login() {
    const router = useRouter();
    const [Loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');
        
        try {
            const result = await signIn('credentials', {
                email: formData.email,
                password: formData.password,
                redirect: false,
            });

            if (result?.error) {
                setError('Login failed. Please check your credentials and try again.');
            } else if (result?.ok) {
                setSuccess('Login successful!');
                setTimeout(() => {
                    router.push('/');
                }, 1000);
            }
        } catch (error) {
            setError('An unexpected error occurred. Please try again.');
            console.error('Login error:', error);
        } finally {
            setLoading(false);
            setFormData({ email: '', password: '' });
        }
    }
    return (
        <div className="flex items-center w-full h-screen bg-gray-200">
            <div className="flex items-center flex-col w-2/3 h-10/11 bg-white m-auto rounded-md">
                <h1 className="font-serif font-bold text-2xl pt-20">卿诗雨Book</h1>
                    <p className="font-serif font-bold text-3xl">Sign in to your account</p>
                    
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mt-4 w-96">
                            {error}
                        </div>
                    )}
                    
                    {success && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mt-4 w-96">
                            {success}
                        </div>
                    )}
                    
                    <form className="flex flex-col" onSubmit={handleSubmit}>
                        <label htmlFor="email" className="font-serif font-bold text-xl mt-10">Email Address:</label>
                        <div className="mt-2">
                            <input 
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="border border-gray-300 rounded-md px-4 py-2 w-96"
                            />
                        </div>
                        <label htmlFor="password" className="font-serif font-bold text-xl mt-4">Password:</label>
                        <div className="mt-2">
                            <input 
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                className="border border-gray-300 rounded-md px-4 py-2 w-96"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={Loading}
                            className="bg-black font-serif font-bold text-1xl text-white rounded-md px-4 py-2 mt-4"
                            
                        >
                            {Loading ? 'Loading...' : 'Sign In'}
                        </button >
                    </form>
            </div>
        </div>
    )
}