import React, { useState, useEffect } from 'react';
import { Camera, Trophy, Home, User, History, Zap, CheckCircle, Smartphone, CreditCard } from 'lucide-react';
import CameraOverlay from './components/CameraOverlay';
import { auth, loginAnonymously, db } from './utils/firebase';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

const App = () => {
    const [screen, setScreen] = useState('onboarding');
    const [sessionData, setSessionData] = useState(null);
    const [isPremium, setIsPremium] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        loginAnonymously().then(setUser);
    }, []);

    const navigate = (next) => setScreen(next);

    // --- Screens ---

    const Onboarding = () => (
        <div className="flex flex-col items-center justify-between min-h-screen p-8 bg-dark">
            <div className="flex-1 flex flex-col items-center justify-center text-center">
                <img src="/assets/characters/leo_hero.png" alt="Leo" className="w-80 h-80 mb-10 character-img" />
                <h1 className="text-5xl font-bold mb-6">Hello! I'm Leo.</h1>
                <p className="text-2xl text-gray-300 leading-relaxed mb-10 px-4">
                    Ready to transform your body in <span className="neon-orange font-bold text-3xl">21 Days</span>?
                    I'll be your AI coach for perfect squats!
                </p>
                <div className="flex flex-col gap-4 w-full max-w-xs">
                    <div className="flex items-center gap-3 text-left bg-zinc-800/50 p-4 rounded-xl">
                        <Zap className="vibrant-mint" />
                        <span>AI Real-time Feedback</span>
                    </div>
                    <div className="flex items-center gap-3 text-left bg-zinc-800/50 p-4 rounded-xl">
                        <CheckCircle className="vibrant-mint" />
                        <span>Zero Equipment Needed</span>
                    </div>
                </div>
            </div>
            <button
                onClick={() => navigate('dashboard')}
                className="w-full max-w-md bg-secondary text-black font-bold py-5 text-xl rounded-2xl shadow-lg shadow-emerald-500/20"
            >
                LET'S START!
            </button>
        </div>
    );

    const Dashboard = () => (
        <div className="flex flex-col min-h-screen p-6 bg-dark">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold">Dashboard</h2>
                    <p className="text-gray-400">Day 1 of 21</p>
                </div>
                <div className="flex items-center gap-2 bg-zinc-800 px-4 py-2 rounded-full">
                    <Zap className="neon-orange w-5 h-5 fill-current" />
                    <span className="font-bold">LV. 1</span>
                </div>
            </header>

            <div className="flex-1 flex flex-col gap-6">
                {/* Leo's Tip */}
                <div className="relative bg-zinc-800/50 p-6 rounded-3xl border border-zinc-700/50">
                    <div className="flex items-start gap-4">
                        <img src="/assets/characters/leo_hero.png" alt="Leo" className="w-16 h-16 rounded-full border-2 border-secondary character-img" />
                        <div>
                            <p className="font-bold mb-1">Leo's Daily Tip</p>
                            <p className="text-sm text-gray-300">"Keep your weight on your heels for better balance!"</p>
                        </div>
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-800/30 p-4 rounded-2xl border border-zinc-700/30">
                        <p className="text-gray-400 text-sm mb-1">Total Squats</p>
                        <p className="text-2xl font-bold">0</p>
                    </div>
                    <div className="bg-zinc-800/30 p-4 rounded-2xl border border-zinc-700/30">
                        <p className="text-gray-400 text-sm mb-1">Streak</p>
                        <p className="text-2xl font-bold">0 Days</p>
                    </div>
                </div>

                {/* Big Start Button */}
                <button
                    onClick={() => navigate('workout')}
                    className="flex-1 flex flex-col items-center justify-center bg-secondary text-black rounded-3xl p-8 relative overflow-hidden group"
                >
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-active:opacity-100 transition-opacity"></div>
                    <Camera className="w-16 h-16 mb-4" />
                    <p className="text-2xl font-bold">START WORKOUT</p>
                    <p className="text-sm opacity-70 mt-1">AI Posture Tracking</p>
                </button>

                {!isPremium && (
                    <div
                        onClick={() => navigate('premium')}
                        className="bg-primary/10 border border-primary/30 p-4 rounded-2xl flex items-center justify-between cursor-pointer"
                    >
                        <div className="flex items-center gap-3">
                            <Trophy className="neon-orange" />
                            <div>
                                <p className="font-bold text-sm">Unlock Elite Pack</p>
                                <p className="text-xs text-gray-400">Personal coaching & Analytics</p>
                            </div>
                        </div>
                        <span className="text-xs font-bold neon-orange">BUY</span>
                    </div>
                )}
            </div>

            <nav className="flex justify-between items-center py-6 mt-4">
                <Home className="vibrant-mint" />
                <History className="text-gray-500" />
                <User className="text-gray-500" />
            </nav>
        </div>
    );

    const Workout = () => (
        <div className="relative min-h-screen bg-black overflow-hidden">
            <CameraOverlay
                onComplete={(stats) => {
                    setSessionData(stats);
                    navigate('result');
                }}
                onCancel={() => navigate('dashboard')}
            />
            {/* Leo Bubble Overlay handled by CameraOverlay or separately */}
        </div>
    );

    const Result = () => (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-dark text-center">
            <img src="/assets/characters/leo_success.png" alt="Victory" className="w-80 h-80 mb-10 character-img" />
            <h1 className="text-4xl font-bold vibrant-mint mb-2">Great Job!</h1>
            <p className="text-xl text-gray-300 mb-8">You've completed your daily mission.</p>

            <div className="grid grid-cols-3 gap-4 w-full max-w-md mb-8">
                <div className="bg-zinc-800 p-4 rounded-2xl">
                    <p className="text-gray-400 text-xs mb-1">Squats</p>
                    <p className="text-2xl font-bold">{sessionData?.count || 0}</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-2xl">
                    <p className="text-gray-400 text-xs mb-1">Accuracy</p>
                    <p className="text-2xl font-bold">{sessionData?.accuracy || 0}%</p>
                </div>
                <div className="bg-zinc-800 p-4 rounded-2xl">
                    <p className="text-gray-400 text-xs mb-1">EXP</p>
                    <p className="text-2xl font-bold">+50</p>
                </div>
            </div>

            <div className="flex flex-col gap-4 w-full max-w-xs">
                <button
                    onClick={() => navigate('dashboard')}
                    className="bg-primary text-white font-bold py-4 rounded-2xl shadow-lg"
                >
                    BACK TO HOME
                </button>
                <button className="text-gray-400 text-sm hover:underline">SHARE SUCCESS</button>
            </div>
        </div>
    );

    const Premium = () => (
        <div className="flex flex-col min-h-screen bg-dark p-8">
            <header className="flex justify-between items-center mb-10">
                <button onClick={() => navigate('dashboard')} className="text-gray-400 underline">Close</button>
                <h2 className="text-xl font-bold">Premium</h2>
                <div className="w-10"></div>
            </header>

            <div className="flex-1 text-center">
                <img src="/assets/characters/leo_success.png" alt="Premium" className="w-48 h-48 mx-auto mb-6 grayscale brightness-50" />
                <h1 className="text-3xl font-bold mb-4 italic">Unlock <span className="neon-orange">ELITE CHALLENGE</span></h1>
                <p className="text-gray-400 mb-8">Take your fitness to the next level with advanced features and exclusive coaching.</p>

                <ul className="text-left space-y-4 mb-10 max-w-sm mx-auto">
                    {[
                        'Advanced AI Posture Analysis',
                        'Full Workout History & Trends',
                        'Personal Nutrition Guide',
                        'Exclusive Reward Badges',
                        'No Watermarks on Social Sharing'
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3">
                            <CheckCircle className="vibrant-mint w-5 h-5 flex-shrink-0" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-auto">
                <div className="bg-zinc-800 p-6 rounded-3xl border-2 border-primary mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-3">
                            <CreditCard className="text-gray-400" />
                            <span className="font-bold">Lifetime Access</span>
                        </div>
                        <span className="text-2xl font-bold">$14.99</span>
                    </div>
                    <PayPalButtons
                        createOrder={(data, actions) => {
                            return actions.order.create({
                                purchase_units: [
                                    {
                                        amount: { value: "14.99" },
                                        description: "Leo's Elite Challenge"
                                    },
                                ],
                            });
                        }}
                        onApprove={(data, actions) => {
                            return actions.order.capture().then((details) => {
                                alert("Transaction completed by " + details.payer.name.given_name);
                                setIsPremium(true);
                                navigate('dashboard');
                            });
                        }}
                    />
                </div>
                <p className="text-[10px] text-gray-500 text-center">By purchasing, you agree to our Terms and Service. One-time payment only.</p>
            </div>
        </div>
    );

    return (
        <PayPalScriptProvider options={{ "client-id": "AaOnGk4TnA2Bm36Wf_j4NE5A0-FwWuJ7tSKxHqq9oi9dWkBKHae8jW4IsAk6GRsVfNGmMJM0u4bIRmts" }}>
            <div className="app-container relative">
                {screen === 'onboarding' && <Onboarding />}
                {screen === 'dashboard' && <Dashboard />}
                {screen === 'workout' && <Workout />}
                {screen === 'result' && <Result />}
                {screen === 'premium' && <Premium />}
            </div>
        </PayPalScriptProvider>
    );
};

export default App;
