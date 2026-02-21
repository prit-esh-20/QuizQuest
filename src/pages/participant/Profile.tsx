import { motion } from 'framer-motion';
import { Settings, Zap, Shield, Sparkles, TrendingUp, Trophy, X, Monitor, Volume2, Eye, Palette, Bell, Key } from 'lucide-react';
import { useAuth } from '../../components/AuthContext';
import { useState } from 'react';

const achievements = [
    { icon: Shield, name: 'First Blood', desc: 'Complete first quiz', earned: true, color: 'text-neon-blue' },
    { icon: Sparkles, name: 'Flawless', desc: '100% accuracy', earned: true, color: 'text-neon-purple' },
    { icon: TrendingUp, name: 'Speedster', desc: 'Finish under 1 min', earned: false, color: 'text-neon-pink' },
    { icon: Trophy, name: 'Champion', desc: 'Reach level 20', earned: true, color: 'text-yellow-400' },
    { icon: Zap, name: 'Overcharge', desc: 'Score 5000 XP in event', earned: false, color: 'text-orange-400' },
];

const stats = [
    { label: 'Total XP', value: '24,500', trend: '+1.2k this week' },
    { label: 'Global Rank', value: '#3', trend: 'Up 4 spots' },
    { label: 'Current Streak', value: '7 Days', trend: 'Best: 14' },
    { label: 'Win Rate', value: '84%', trend: 'Top 10%' },
];

const Profile = () => {
    const { user } = useAuth();
    const [showSysConfig, setShowSysConfig] = useState(false);

    if (!user) return null;
    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            {/* Top Profile Banner */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 blur-[100px] pointer-events-none" />

                {/* Avatar */}
                <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-neon-blue p-2 shadow-neon-blue flex justify-center items-center relative z-10 bg-background overflow-hidden">
                        <span className="text-4xl font-bold font-['Rajdhani'] text-glow-blue uppercase">{user.name.charAt(0)}</span>
                    </div>
                    {/* Animated rings */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                        className="absolute -inset-4 border border-dashed border-neon-blue/50 rounded-full"
                    />
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                        className="absolute -inset-8 border border-dotted border-neon-purple/30 rounded-full"
                    />
                </div>

                <div className="flex-1 text-center md:text-left z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-4xl font-bold font-['Rajdhani'] text-glow-blue tracking-wider mb-2">{user.name}</h1>
                            <p className="text-neon-blue font-['Inter'] uppercase tracking-widest text-sm flex items-center justify-center md:justify-start gap-2">
                                <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse" />
                                Novice Cyber-Runner
                            </p>
                        </div>
                        <button 
                            onClick={() => setShowSysConfig(true)}
                            className="glass-card px-4 py-2 flex items-center gap-2 hover:bg-white/10 transition-colors border-white/5"
                        >
                            <Settings className="w-4 h-4" />
                            <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Sys Config</span>
                        </button>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
                        <div className="bg-black/40 px-4 py-2 rounded-xl border border-white/5">
                            <span className="text-gray-400 text-xs uppercase block">Level</span>
                            <span className="font-['Rajdhani'] font-bold text-xl text-white">24</span>
                        </div>
                        <div className="bg-black/40 px-4 py-2 rounded-xl border border-neon-blue/30 shadow-[inset_0_0_10px_rgba(0,243,255,0.1)]">
                            <span className="text-neon-blue text-xs uppercase block">Title Progress</span>
                            <span className="font-['Rajdhani'] font-bold text-xl text-white">45%</span>
                        </div>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Stats Grid */}
                <div className="md:col-span-1 space-y-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-card p-6 border-l-2 border-l-neon-purple/50 hover:border-l-neon-purple transition-all relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-neon-purple/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 pointer-events-none" />
                            <div className="text-sm text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
                            <div className="text-2xl font-bold font-['Rajdhani'] text-glow-white mb-2">{stat.value}</div>
                            <div className="text-xs text-neon-purple font-['Inter']">{stat.trend}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Performance & Badges */}
                <div className="md:col-span-2 space-y-8">
                    {/* Neon Line Graph Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-6 h-64 border-t border-t-neon-blue relative overflow-hidden flex flex-col"
                    >
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 mb-4">Performance Matrix</h3>
                        <div className="flex-1 relative border-l border-b border-white/10 flex items-end">
                            {/* Fake animated line graph */}
                            <svg className="absolute w-full h-full inset-0" preserveAspectRatio="none">
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    d="M0,100 Q10,80 20,90 T40,60 T60,40 T80,30 T100,10"
                                    fill="none"
                                    stroke="url(#gradient)"
                                    strokeWidth="3"
                                    className="drop-shadow-neon-blue"
                                    vectorEffect="non-scaling-stroke"
                                />
                                <defs>
                                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#b026ff" />
                                        <stop offset="100%" stopColor="#00f3ff" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            {/* Grid lines */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-2 tracking-widest uppercase">
                            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                        </div>
                    </motion.div>

                    {/* Achievement Badges */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card p-6 border-white/5"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 flex-1">Badge Collection</h3>
                            <span className="text-neon-pink font-['Rajdhani'] font-bold text-lg ml-4 text-glow-pink">3/5</span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                            {achievements.map((ach, i) => (
                                <div key={i} className={`p-4 rounded-xl border transition-all duration-300 flex flex-col items-center text-center 
                  ${ach.earned ? 'bg-white/5 border-white/10 hover:border-white/30' : 'bg-black/50 border-transparent opacity-50 grayscale'}`}
                                >
                                    <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center ${ach.earned ? `bg-${ach.color.split('-')[1]}-${ach.color.split('-')[2]}/10 shadow-[0_0_15px_var(--tw-shadow-color)] shadow-${ach.color.split('-')[1]}-${ach.color.split('-')[2]}/30` : 'bg-white/5'}`}>
                                        <ach.icon className={`w-6 h-6 ${ach.earned ? ach.color : 'text-gray-500'}`} />
                                    </div>
                                    <h4 className={`font-bold tracking-wide font-['Rajdhani'] ${ach.earned ? 'text-white' : 'text-gray-400'}`}>{ach.name}</h4>
                                    <p className="text-xs text-gray-500 mt-1">{ach.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
            
            {/* System Configuration Modal */}
            {showSysConfig && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="glass-card w-full max-w-md rounded-xl border border-white/20 p-6 relative"
                    >
                        <button 
                            onClick={() => setShowSysConfig(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        
                        <h2 className="text-2xl font-bold font-['Rajdhani'] mb-6 text-center text-glow-purple">System Configuration</h2>
                        
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Palette className="w-5 h-5 text-neon-purple" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Theme</span>
                                </div>
                                <select className="bg-background border border-white/20 rounded px-3 py-1 text-sm">
                                    <option>Cyberpunk</option>
                                    <option>Dark Mode</option>
                                    <option>Blue Matrix</option>
                                </select>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Volume2 className="w-5 h-5 text-neon-blue" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Sound Effects</span>
                                </div>
                                <input type="range" min="0" max="100" defaultValue="75" className="w-24 accent-neon-blue" />
                            </div>
                            
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Eye className="w-5 h-5 text-neon-pink" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Animations</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400">ON</span>
                                    <div className="w-10 h-5 bg-neon-purple/30 rounded-full relative">
                                        <div className="w-5 h-5 bg-neon-purple rounded-full absolute top-0 left-5"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Monitor className="w-5 h-5 text-neon-blue" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Display Quality</span>
                                </div>
                                <select className="bg-background border border-white/20 rounded px-3 py-1 text-sm">
                                    <option>Ultra</option>
                                    <option>High</option>
                                    <option>Medium</option>
                                    <option>Low</option>
                                </select>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Bell className="w-5 h-5 text-neon-pink" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Notifications</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-400">ON</span>
                                    <div className="w-10 h-5 bg-neon-blue/30 rounded-full relative">
                                        <div className="w-5 h-5 bg-neon-blue rounded-full absolute top-0 left-5"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <Key className="w-5 h-5 text-neon-purple" />
                                    <span className="font-['Rajdhani'] uppercase tracking-widest text-sm">Security Level</span>
                                </div>
                                <span className="text-xs bg-neon-purple/20 px-2 py-1 rounded uppercase">High</span>
                            </div>
                        </div>
                        
                        <div className="mt-6 flex justify-end gap-3">
                            <button 
                                onClick={() => setShowSysConfig(false)}
                                className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/5 transition-colors font-['Rajdhani'] uppercase tracking-widest text-sm"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={() => {
                                    setShowSysConfig(false);
                                    alert('Configuration saved successfully!');
                                }}
                                className="px-4 py-2 rounded-lg bg-neon-purple/20 hover:bg-neon-purple/30 border border-neon-purple/50 transition-colors font-['Rajdhani'] uppercase tracking-widest text-sm"
                            >
                                Apply
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Profile;
