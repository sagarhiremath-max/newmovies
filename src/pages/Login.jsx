import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter a valid email and password.');
            return;
        }

        // Mock login - just navigate to profiles
        navigate('/profiles');
    };

    return (
        <div className="relative min-h-screen bg-black w-full h-full md:bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] bg-no-repeat bg-center bg-cover">
            <div className="bg-black w-full h-full md:bg-black/60 min-h-screen">
                <nav className="px-4 py-6 md:px-12">
                    <Link to="/">
                        <h1 className="text-netflix-red text-4xl md:text-5xl font-bold cursor-pointer font-sans">MOVIE</h1>
                    </Link>
                </nav>

                <div className="flex justify-center items-center px-4">
                    <div className="bg-black/75 p-8 md:p-16 rounded w-full max-w-[450px] min-h-[600px] text-white">
                        <h1 className="text-3xl font-bold mb-8">Sign In</h1>
                        {error && <p className="p-3 bg-orange-500 text-white rounded mb-4 text-sm">{error}</p>}

                        <form onSubmit={handleLogin} className="flex flex-col space-y-4">
                            <input
                                type="email"
                                placeholder="Email or phone number"
                                className="p-3.5 rounded bg-[#333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-[#454545]"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                className="p-3.5 rounded bg-[#333] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:bg-[#454545]"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button className="bg-netflix-red py-3.5 rounded font-bold mt-6 active:scale-95 transition">
                                Sign In
                            </button>

                            <div className="flex justify-between text-gray-400 text-sm mt-2">
                                <label className="flex items-center space-x-1 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 bg-[#333] border-none focus:ring-0 checked:bg-gray-500" />
                                    <span>Remember me</span>
                                </label>
                                <span className="hover:underline cursor-pointer">Need help?</span>
                            </div>
                        </form>

                        <div className="mt-16 text-gray-400">
                            <p className="mb-4">New to Movie? <span className="text-white hover:underline cursor-pointer">Sign up now.</span></p>
                            <p className="text-xs">
                                This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.
                                <span className="text-blue-500 hover:underline cursor-pointer ml-1">Learn more.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
