import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { RefreshCw, Trophy, Home } from 'lucide-react';

const ResultPage = () => {
    const navigate = useNavigate();
    const [xpDisplay, setXpDisplay] = useState(0);
    const targetXp = 450;
    const targetScore = 85;

    useEffect(() => {
        let currentXp = 0;
        const interval = setInterval(() => {
            currentXp += 15;
            if (currentXp >= targetXp) {
                currentXp = targetXp;
                clearInterval(interval);
            }
            setXpDisplay(currentXp);
        }, 50);
        return () => clearInterval(interval);
    }, [targetXp]);

    return (
        <div className="min-h-full flex flex-col items-center justify-center p-4">
            {/* Animated badge unlock */}
            <motion.div
                initial={{ scale: 0, opacity: 0, rotate: -180 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', bounce: 0.5, duration: 1.5 }}
                className="relative mb-12"
            >
                <div className="absolute inset-0 rounded-full bg-neon-purple/50 blur-[50px] animate-pulse" />
                <div className="w-32 h-32 glass-card rounded-full border-2 border-neon-purple flex items-center justify-center shadow-[0_0_50px_rgba(176,38,255,0.6)] relative z-10 bg-black/50">
                    <Trophy className="w-16 h-16 text-neon-purple drop-shadow-neon-purple" />
                </div>
                <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -bottom-4 bg-neon-purple text-background px-4 py-1 rounded-full font-bold font-['Rajdhani'] text-sm tracking-widest uppercase shadow-neon-purple z-20 whitespace-nowrap left-1/2 transform -translate-x-1/2"
                >
                    New Rank Unlocked
                </motion.div>
            </motion.div>

            {/* Score & Chart */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl mb-12">
                {/* Circular Chart */}
                <motion.div
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="glass-card p-8 flex flex-col items-center justify-center relative border-white/5"
                >
                    <div className="relative w-40 h-40">
                        <svg className="w-full h-full transform -rotate-90">
                            <circle cx="80" cy="80" r="72" className="stroke-white/10" strokeWidth="12" fill="none" />
                            <motion.circle
                                initial={{ strokeDashoffset: 452 }}
                                animate={{ strokeDashoffset: 452 - (452 * targetScore) / 100 }}
                                transition={{ duration: 2, ease: "easeOut", delay: 1 }}
                                cx="80" cy="80" r="72"
                                className="stroke-neon-blue drop-shadow-neon-blue"
                                strokeWidth="12"
                                fill="none"
                                strokeDasharray="452"
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.5 }}
                                className="text-5xl font-bold font-['Rajdhani'] text-glow-blue"
                            >
                                {targetScore}%
                            </motion.span>
                            <span className="text-gray-400 text-xs tracking-widest uppercase">Accuracy</span>
                        </div>
                    </div>
                </motion.div>

                {/* XP Gain */}
                <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="glass-card p-8 flex flex-col justify-center items-center text-center relative border-white/5 overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-neon-purple/10 to-transparent pointer-events-none" />
                    <h3 className="text-lg font-['Rajdhani'] tracking-widest text-gray-400 mb-2 uppercase">XP Earned</h3>
                    <motion.div
                        key={xpDisplay}
                        className="text-6xl font-bold font-['Rajdhani'] text-glow-purple text-neon-purple mb-4"
                    >
                        +{xpDisplay}
                    </motion.div>
                    <p className="text-sm text-gray-400 tracking-wide font-['Inter']">Time Bonus included!</p>
                </motion.div>
            </div>

            {/* Action Buttons */}
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
                className="flex gap-6"
            >
                <button
                    onClick={() => navigate('/participant/dashboard')}
                    className="glass-card px-8 py-4 font-bold font-['Rajdhani'] tracking-widest uppercase hover:bg-white/5 transition-colors flex items-center gap-2 border-white/10"
                >
                    <Home className="w-5 h-5 text-gray-400" />
                    Return Hub
                </button>
                <button
                    onClick={() => navigate('/participant/dashboard')} // usually goes to a pre-quiz page, hub is fine for demo
                    className="bg-neon-blue/10 border-2 border-neon-blue text-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:shadow-neon-blue px-10 py-4 rounded-xl font-bold font-['Rajdhani'] tracking-widest uppercase hover:bg-neon-blue hover:text-background transition-all flex items-center gap-2 group"
                >
                    <RefreshCw className="w-5 h-5 group-hover:animate-spin-slow" />
                    Play Again
                </button>
            </motion.div>
        </div>
    );
};

export default ResultPage;
