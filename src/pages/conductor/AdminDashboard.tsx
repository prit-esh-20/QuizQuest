import { motion } from 'framer-motion';
import { Database, Users, Activity, BarChart3, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const stats = [
    { label: 'Total Arenas', value: '42', icon: Database, color: 'text-neon-purple', countup: true },
    { label: 'Live Runners', value: '1,337', icon: Users, color: 'text-neon-blue', countup: true },
    { label: 'Engagement Rate', value: '89%', icon: Activity, color: 'text-neon-pink', countup: false },
    { label: 'System Uptime', value: '99.9%', icon: BarChart3, color: 'text-white', countup: false },
];

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <h1 className="text-4xl font-bold font-['Rajdhani'] mb-8 text-glow-purple text-neon-purple">
                Command Center
            </h1>

            {/* Top Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className={`glass-card p-6 border-l-4 border-l-${stat.color.split('-')[1]}-${stat.color.split('-')[2] || 'white'} relative overflow-hidden group hover:shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${stat.color.split('-')[1]}-${stat.color.split('-')[2] || 'white'}/20 transition-all`}
                    >
                        <div className={`absolute top-0 right-0 p-4 opacity-10 blur-sm group-hover:opacity-20 transition-opacity`}>
                            <stat.icon className={`w-24 h-24 ${stat.color}`} />
                        </div>
                        <div className="relative z-10 flex flex-col h-full justify-between">
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs uppercase tracking-widest text-gray-400">{stat.label}</span>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 + 0.3 }}
                                className={`text-4xl font-bold font-['Rajdhani'] ${stat.color}`}
                            >
                                {stat.value}
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions */}
                <div className="lg:col-span-1 space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card p-6 border-neon-purple/30"
                    >
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 mb-4">Quick Deploy</h3>
                        <div className="space-y-4">
                            <button
                                onClick={() => navigate('/conductor/create')}
                                className="w-full bg-neon-purple/20 border border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white py-3 rounded-lg font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 group"
                            >
                                <Database className="w-5 h-5 group-hover:animate-pulse" />
                                New Arena
                            </button>
                            <button
                                onClick={() => navigate('/conductor/manage/1')}
                                className="w-full glass-card hover:bg-white/5 py-3 rounded-lg font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 text-gray-300 hover:text-white border-white/10"
                            >
                                Manage Existing
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card p-6 border-white/5"
                    >
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 mb-4">Recent Deployments</h3>
                        <div className="space-y-3">
                            {['Cyber Sec Basics', 'Advanced React', 'AI Ethics'].map((quiz, i) => (
                                <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-white/5 last:border-0 hover:bg-white/5 px-2 rounded-md transition-colors cursor-pointer" onClick={() => navigate(`/conductor/manage/${i}`)}>
                                    <span className="font-bold text-gray-300">{quiz}</span>
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <span>{Math.floor(Math.random() * 500) + 10} runners</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Analytics Chart Mock */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="lg:col-span-2 glass-card p-6 border-t-2 border-t-neon-blue relative overflow-hidden"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-2 flex-1">Network Traffic (Last 7 Days)</h3>
                        <button onClick={() => navigate('/conductor/analytics')} className="text-gray-400 hover:text-neon-blue font-bold uppercase tracking-widest text-xs ml-4 border border-white/10 px-3 py-1 rounded hover:border-cyan-400 transition-colors">Full Report</button>
                    </div>

                    <div className="h-72 w-full relative flex items-end justify-between px-2">
                        {/* Grid Lines */}
                        <div className="absolute inset-0 flex flex-col justify-between pt-8 pb-6 border-l border-b border-white/10">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-full border-t border-white/5" />
                            ))}
                        </div>

                        {/* Bars */}
                        {[40, 60, 45, 80, 55, 90, 70].map((height, i) => (
                            <div key={i} className="w-1/12 md:w-8 relative z-10 flex flex-col items-center group">
                                {/* Tooltip */}
                                <div className="absolute -top-10 opacity-0 group-hover:opacity-100 bg-black/80 px-2 py-1 rounded text-xs text-neon-blue border border-neon-blue/50 tracking-widest transition-opacity pointer-events-none w-max">
                                    {height * 10} Users
                                </div>
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                    className={`w-full rounded-t-sm shadow-[0_0_15px_rgba(0,243,255,0.4)] relative ${i === 6 ? 'bg-neon-pink shadow-[0_0_15px_rgba(255,0,127,0.4)]' : 'bg-neon-blue'}`}
                                >
                                    <div className="absolute inset-0 bg-white/20" />
                                </motion.div>
                                <span className="text-gray-500 text-xs mt-2 font-['Inter'] uppercase">D{i + 1}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default AdminDashboard;
