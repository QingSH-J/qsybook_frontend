"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Login() {
    const router = useRouter();
    const [Loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        nickname: "",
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
            const response = await axios.post('http://localhost:8080/api/register', {
                username: formData.username,
                email: formData.email,
                password: formData.password,
            });
            setSuccess('Login successful!');
            console.log('Login successful:', response.data);
            setTimeout(() => {
                router.push('/login')
            }, 2000);
        }catch(error){
            setError('Login failed. Please try again.');
            console.error('Login failed:', error);
        }finally{
            setLoading(false);
            setFormData({ username: '', email: '', password: '', nickname: '' } );
        }
    }
    return (
        <div className="flex items-center w-full h-screen bg-gray-200">
            <div className="flex items-center flex-col w-2/3 h-10/11 bg-white m-auto rounded-md">
                <h1 className="font-serif font-bold text-2xl pt-20">卿诗雨Book</h1>
                    <p className="font-serif font-bold text-3xl">Sign Up to your account</p>
                    <form className="flex flex-col" onSubmit={handleSubmit}>
                        <label htmlFor="username" className="font-serif font-bold text-xl mt-10">Username:</label>
                        <div className="mt-2">
                            <input 
                                type="username"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                className="border border-gray-300 rounded-md px-4 py-2 w-96"
                            />
                        </div>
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
                            {Loading ? 'Loading...' : 'Sign Up'}
                        </button >
                    </form>
            </div>
        </div>
    )
}