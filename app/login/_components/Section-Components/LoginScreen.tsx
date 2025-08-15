import { api } from "@/helper/external-api/apiClient";
import getHeader from "@/lib/getHeader";
import { useUser } from "@/lib/useUser";
import { dispatch } from "@/redux/store";
import { LoginResponse } from "@/types/type";
import { useRouter } from "next/navigation";
import React, { useState, Fragment } from "react";


const LoginScreen = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setLoading(true);
        const body = {
            username: formData.username.toLowerCase(),
            password: formData.password,
        };
        try {
            const headers = await getHeader({ data: body, timestamp: Date.now() });
            const response = await api<LoginResponse>({
                endpoint: '/api/auth/login',
                method: 'POST',
                options: { body, headers },
            });

            await useUser({
                username: response.data.username,
                first_name: response.data.first_name,
                last_name: response.data.last_name,
                email: response.data.email,
                access_token: response.access_token!,
            });

            localStorage.removeItem('storedRegisterData');
            router.push('/');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Determine if the form is valid (both fields are filled)
    const isFormValid = formData.username.trim() !== '' && formData.password.trim() !== '';

    return (
        <Fragment>
            <div className="flex flex-col w-full items-center justify-center min-h-screen p-8 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
                <div className="w-96 p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold mb-5 text-start">Log In</h1>
                    <h4 className="text-md font-normal mb-6 text-start">please enter your details to log in</h4>
                    <form onSubmit={handleSubmit} className="w-full space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-1" htmlFor="username">
                                Username/Email
                            </label>
                            <input
                                id="username"
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1" htmlFor="password">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white"
                                required
                            />
                        </div>

                        {error && (
                            <div className="text-red-500 text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            // The button is disabled if it's loading OR the form is not valid
                            disabled={loading || !isFormValid}
                            className={`w-full py-2 px-4 rounded-md text-white font-semibold transition-colors
                                ${isFormValid && !loading ? 'bg-[#198754] hover:bg-[#156e42]' : 'bg-gray-400 cursor-not-allowed'}
                            `}
                        >
                            {loading ? 'Logging in...' : 'Log In'}
                        </button>
                    </form>
                </div>
            </div>
        </Fragment>
    );
};

export default LoginScreen;
