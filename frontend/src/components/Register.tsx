import { useState } from "react";
import { register } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const [username, setUsername] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPass, setShowPass] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [successMessage, setSuccessMessage] = useState<string>("");

    const navigate = useNavigate();

    const visiblePass = () => (
        setShowPass(prev => !prev)
    );

    const handleRegister = async (e: any) => {
        e.preventDefault();
        
        // Reset feedback states on fresh submit
        setErrorMessage("");
        setSuccessMessage("");

        if (!username || !email || !password) {
            setErrorMessage("Please fill in all fields.");
            return;
        }
        
        setIsLoading(true);
        const userData = { username, email, password };

        try {
            let res = await register(userData);
            console.log("response:", res);
            
            setSuccessMessage("Account created successfully! Redirecting...");
            setUsername("");
            setEmail("");
            setPassword("");
            
            setTimeout(() => {
                navigate("/login");
            }, 2000);

        } catch (error: any) {
            console.log(error);
            setErrorMessage(error.message || "Registration failed. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen w-full bg-slate-100 font-sans antialiased">
            {/* Left Side: Modern Graphic/Marketing Panel */}
            <div className="hidden m-10 rounded-xl w-1/2 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 lg:flex flex-col justify-between p-12 text-white relative overflow-hidden">
                <div className="absolute top-[-20%] left-[-10%] w-96 h-96 rounded-full bg-white/10 blur-3xl"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-purple-400/20 blur-3xl"></div>

                <div className="flex items-center gap-2 font-bold text-xl tracking-wide z-10">
                    <span>Assembly tracker</span>
                </div>

                <div className="space-y-4 max-w-md z-10">
                    <h2 className="text-4xl font-extrabold tracking-tight leading-tight">
                        Tracker and Dashboard
                    </h2>
                </div>
            </div>

            {/* Right Side: Clean Form Container */}
            <div className="m-3 sm:m-3 md:m-5 lg:m-10 rounded-xl w-full lg:w-1/2 flex flex-col justify-center items-center px-6 md:px-12 xl:px-24 bg-white">
                <div className="w-full max-w-md space-y-8">
                    {/* Header */}
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Create an account
                        </h1>
                        <p className="text-sm text-slate-500">
                            Already have an account?{" "}
                            <Link to={"/login"}
                                className="font-semibold text-indigo-600 hover:text-indigo-500 transition-colors">
                                Login
                            </Link>
                        </p>
                    </div>

                    {/* Form Layout */}
                    <form onSubmit={handleRegister} className="space-y-5">
                        
                       

                        {/* Username Input Container */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700">Username</label>
                            <input
                                className="w-full h-11 border border-slate-200 rounded-lg px-3.5 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="johndoe"
                                required
                            />
                        </div>

                        {/* Email Input Container */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700">Email Address</label>
                            <input
                                className="w-full h-11 border border-slate-200 rounded-lg px-3.5 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                
                            />
                        </div>

                        {/* Password Input Container */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700">Password</label>
                            <div className="relative flex items-center">
                                <input
                                    className="w-full h-11 border border-slate-200 rounded-lg px-3.5 py-2 pr-12 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
                                    type={showPass ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={visiblePass}
                                    className="absolute right-3 text-xs font-semibold text-slate-500 hover:text-slate-700 focus:outline-none"
                                >
                                    <div className="w-5 h-5 cursor-pointer">
                                        {showPass ? <img src="/assets/hidden.png" alt="hide" /> : <img src="/assets/show.png" alt="show" />}
                                    </div>
                                </button>
                            </div>
                        </div>

                         {errorMessage && (
                            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg font-medium animate-fadeIn">
                                 {errorMessage}
                            </div>
                        )}

                        {successMessage && (
                            <div className="p-3 text-sm text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg font-medium animate-fadeIn">
                                 {successMessage}
                            </div>
                        )}

                        {/* Register Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-11 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold rounded-lg shadow-sm transition-all duration-150 flex items-center justify-center mt-2 cursor-pointer"
                        >
                            {isLoading ? "Creating account..." : "Register"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
