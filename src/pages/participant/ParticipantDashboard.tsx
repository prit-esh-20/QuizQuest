import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Flame, Trophy, Play, Star, ChevronRight, Layout, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../components/AuthContext';

const ParticipantDashboard = () => {
    const navigate = useNavigate();
    const { user, enableConductor } = useAuth();
    const [showActivationModal, setShowActivationModal] = useState(false);
    const [isActivating, setIsActivating] = useState(false);

    const xp = 2450;
    const nextLevelXp = 3000;
    const progress = (xp / nextLevelXp) * 100;

    const handleCreateQuiz = () => {
        if (user?.roles.includes('conductor')) {
            navigate('/conductor/dashboard');
        } else {
            setShowActivationModal(true);
        }
    };

    const handleActivate = async () => {
        setIsActivating(true);
        // Simulate activation delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        enableConductor();
        setIsActivating(false);
        setShowActivationModal(false);
        navigate('/conductor/dashboard');
    };

    if (!user) return null;

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            {/* Activation Modal */}
            <AnimatePresence>
                {showActivationModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => !isActivating && setShowActivationModal(false)}
                            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="glass-card w-full max-w-lg p-10 border-neon-purple shadow-neon-purple/20 relative z-10"
                        >
                            {!isActivating ? (
                                <>
                                    <button
                                        onClick={() => setShowActivationModal(false)}
                                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                    <div className="text-center mb-8">
                                        <div className="w-20 h-20 bg-neon-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-neon-purple border border-neon-purple/50">
                                            <Layout className="w-10 h-10 text-neon-purple" />
                                        </div>
                                        <h2 className="text-3xl font-bold font-['Rajdhani'] text-glow-purple tracking-wider mb-3">
                                            Enable Conductor Mode?
                                        </h2>
                                        <p className="text-gray-400 leading-relaxed font-['Inter']">
                                            Unleash your creativity. Host your own arenas, design challenging questions, and manage live competition metrics.
                                        </p>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                            <Sparkles className="w-5 h-5 text-neon-purple flex-shrink-0" />
                                            <span className="text-sm text-gray-300">Unlock the 'Create Arena' toolkit</span>
                                        </div>
                                        <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                            <Trophy className="w-5 h-5 text-neon-purple flex-shrink-0" />
                                            <span className="text-sm text-gray-300">Earn Conductor Medals and Ratings</span>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handleActivate}
                                        className="w-full mt-10 bg-neon-purple text-background py-4 rounded-xl font-bold font-['Rajdhani'] uppercase tracking-widest text-lg shadow-neon-purple"
                                    >
                                        Activate Conductor Mode
                                    </motion.button>
                                </>
                            ) : (
                                <div className="text-center py-10">
                                    <div className="w-20 h-20 border-4 border-neon-purple border-t-transparent rounded-full animate-spin mx-auto mb-8 shadow-neon-purple" />
                                    <h3 className="text-2xl font-bold font-['Rajdhani'] text-neon-purple tracking-widest animate-pulse">
                                        INITIALIZING COMMAND CENTER...
                                    </h3>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Header & Stats Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Core Stats */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="col-span-1 md:col-span-2 glass-card p-8 flex items-center justify-between relative overflow-hidden group"
                >
                    <div className="absolute top-[-50%] right-[-10%] w-64 h-64 bg-neon-blue/10 rounded-full blur-[80px]" />

                    <div className="flex items-center gap-8 z-10">
                        {/* Level Indicator */}
                        <div className="relative">
                            <svg className="w-32 h-32 transform -rotate-90">
                                <circle cx="64" cy="64" r="56" className="stroke-white/10" strokeWidth="8" fill="none" />
                                <motion.circle
                                    initial={{ strokeDashoffset: 351 }}
                                    animate={{ strokeDashoffset: 351 - (351 * progress) / 100 }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    cx="64" cy="64" r="56"
                                    className="stroke-neon-blue drop-shadow-neon-blue"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeDasharray="351"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-gray-400 text-sm tracking-widest uppercase">Level</span>
                                <span className="text-4xl font-bold font-['Rajdhani'] text-glow-blue">24</span>
                            </div>
                        </div>

                        {/* XP Data */}
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold font-['Rajdhani'] tracking-wider leading-tight">Welcome back,<br /> {user.name}</h2>
                            <div>
                                <div className="flex justify-between text-sm mb-2 text-gray-400">
                                    <span>{xp} XP</span>
                                    <span>{nextLevelXp} XP to Level 25</span>
                                </div>
                                <div className="h-3 w-64 bg-black/50 rounded-full overflow-hidden border border-white/5">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-gradient-to-r from-neon-blue/50 to-neon-blue shadow-neon-blue relative"
                                    >
                                        <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/50 blur-[2px]" />
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Streak & Quick Info */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-8 flex flex-col justify-center items-center text-center relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-neon-pink/5" />
                    <Flame className="w-16 h-16 text-neon-pink drop-shadow-neon-pink mb-4 animate-pulse" />
                    <span className="text-5xl font-bold font-['Rajdhani'] text-glow-pink">7</span>
                    <span className="text-gray-400 tracking-widest uppercase text-sm mt-2">Day Streak</span>
                </motion.div>
            </div>

            {/* Action Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-10 text-center border-neon-blue/30 relative overflow-hidden flex flex-col justify-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neon-blue/5" />
                    <h3 className="text-2xl font-['Rajdhani'] mb-6 relative z-10">New Daily Challenges Available</h3>
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00f3ff' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/participant/quiz/daily')}
                        className="relative z-10 bg-neon-blue/10 border-2 border-neon-blue text-neon-blue px-12 py-4 rounded-xl font-bold font-['Rajdhani'] text-xl uppercase tracking-widest flex items-center gap-3 mx-auto transition-all"
                    >
                        <Play className="fill-current w-6 h-6" />
                        Start Match
                    </motion.button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="glass-card p-10 text-center border-neon-purple/30 relative overflow-hidden flex flex-col justify-center"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neon-purple/5" />
                    <h3 className="text-2xl font-['Rajdhani'] mb-6 relative z-10 font-bold uppercase tracking-widest text-glow-purple">Host Your Arena</h3>
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 30px #b026ff' }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCreateQuiz}
                        className="relative z-10 bg-neon-purple/10 border-2 border-neon-purple text-neon-purple px-10 py-4 rounded-xl font-bold font-['Rajdhani'] text-xl uppercase tracking-widest flex items-center gap-3 mx-auto transition-all"
                    >
                        <Layout className="w-6 h-6" />
                        Create Quiz
                    </motion.button>
                </motion.div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Achievements */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="glass-card p-6"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 flex-1">Recent Achievements</h3>
                        <button onClick={() => navigate('/participant/profile')} className="text-gray-400 hover:text-neon-blue flex items-center text-sm transition-colors ml-4">
                            View All <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-neon-blue/30 transition-colors">
                                <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/50">
                                    <Star className="w-6 h-6 text-yellow-500 hidden" />
                                    <Trophy className="w-6 h-6 text-yellow-500" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white tracking-wide">Sharp Shooter</h4>
                                    <p className="text-xs text-gray-400">Answer 10 questions in a row correctly</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Live Leaderboard Preview */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="glass-card p-6 border-t-2 border-t-neon-blue"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 flex-1 text-glow-blue">Live Rankings</h3>
                        <button onClick={() => navigate('/participant/leaderboard')} className="text-gray-400 hover:text-neon-blue flex items-center text-sm transition-colors ml-4">
                            Full List <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-3">
                        {['Neo', 'Trinity', user.name, 'Morpheus'].map((name, i) => (
                            <div key={name} className={`flex items-center justify-between p-3 rounded-lg border ${name === user.name ? 'bg-neon-blue/10 border-neon-blue text-neon-blue' : 'bg-black/20 border-white/5 text-gray-300'}`}>
                                <div className="flex items-center gap-4">
                                    <span className={`font-bold font-['Rajdhani'] ${i === 0 ? 'text-yellow-500' : ''}`}>#{i + 1}</span>
                                    <span className="tracking-widest">{name}</span>
                                </div>
                                <span className="font-['Rajdhani'] font-bold">{3000 - i * 150} XP</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ParticipantDashboard;
