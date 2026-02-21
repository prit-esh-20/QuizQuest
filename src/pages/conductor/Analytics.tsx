import { motion } from 'framer-motion';
import { Download, BarChart2, PieChart, Activity, UserCheck } from 'lucide-react';

const Analytics = () => {
    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-neon-blue/20 pb-6">
                <div>
                    <h1 className="text-4xl font-bold font-['Rajdhani'] flex items-center gap-3 text-glow-blue text-white">
                        <BarChart2 className="w-8 h-8 text-neon-blue" />
                        Intelligence Center
                    </h1>
                    <p className="text-gray-400 mt-2 font-['Inter'] tracking-wide border-t border-transparent">Global Telemetry Data</p>
                </div>

                <button className="bg-transparent text-gray-300 border border-white/20 hover:border-neon-pink hover:text-neon-pink hover:bg-neon-pink/10 shadow hover:shadow-[0_0_15px_rgba(255,0,127,0.4)] px-6 py-3 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                    <Download className="w-5 h-5" />
                    Export Log
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Score Distribution mock */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="glass-card p-6 border-t border-t-neon-blue shadow-[inset_0_2px_15px_rgba(0,243,255,0.1)] relative overflow-hidden"
                >
                    <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-4 mb-6 flex items-center gap-2">
                        <PieChart className="w-5 h-5 text-neon-blue" /> Deviation Curve
                    </h3>
                    <div className="h-48 w-full flex items-end justify-around border-b border-white/20 pb-2 px-4 relative">
                        <div className="absolute inset-x-0 bottom-2 top-0 bg-[linear-gradient(to_bottom,#00f3ff11_1px,transparent_1px)] bg-[size:100%_20px]" />
                        {[
                            { label: '<50%', height: 10, color: 'bg-red-500 shadow-red-500/50' },
                            { label: '50-70%', height: 35, color: 'bg-yellow-500 shadow-yellow-500/50' },
                            { label: '70-90%', height: 65, color: 'bg-neon-purple shadow-neon-purple/50' },
                            { label: '90-100%', height: 25, color: 'bg-neon-blue shadow-neon-blue/50' },
                        ].map((bar, i) => (
                            <div key={i} className="flex flex-col items-center w-12 z-10 group">
                                <span className="opacity-0 group-hover:opacity-100 bg-background px-2 py-1 text-xs mb-2 transition-opacity rounded border border-white/10">{bar.height}%</span>
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${bar.height}%` }}
                                    transition={{ duration: 1, delay: i * 0.2 }}
                                    className={`w-full rounded-t-lg shadow-[0_0_15px_var(--tw-shadow-color)] ${bar.color} bg-opacity-80 group-hover:bg-opacity-100 transition-all`}
                                />
                                <span className="text-gray-400 text-xs mt-3 uppercase tracking-widest whitespace-nowrap">{bar.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Engagement Stats mock */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="glass-card p-6 border-t border-t-neon-pink shadow-[inset_0_2px_15px_rgba(255,0,127,0.1)] flex flex-col justify-between"
                >
                    <h3 className="font-['Rajdhani'] text-xl font-bold border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
                        <Activity className="w-5 h-5 text-neon-pink" /> Real-time Nodes
                    </h3>

                    <div className="space-y-6 flex-1 flex flex-col justify-center">
                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-gray-400 uppercase text-xs tracking-widest block mb-1">Peak Concurrency</span>
                                <span className="text-3xl font-bold font-['Rajdhani'] text-glow-pink text-white">4,096<span className="text-sm text-neon-pink ml-2 animate-pulse font-normal font-['Inter'] tracking-widest uppercase">Live</span></span>
                            </div>
                            <div className="w-16 h-16 rounded-full border-4 border-neon-pink/30 flex items-center justify-center p-1 bg-neon-pink/10 shadow-[inset_0_0_20px_rgba(255,0,127,0.2)]">
                                <UserCheck className="w-8 h-8 text-neon-pink" />
                            </div>
                        </div>

                        <div className="border border-white/5 rounded-lg p-4 bg-black/40 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/10 to-transparent w-1/2 pointer-events-none" />
                            <div className="flex justify-between items-center mb-2">
                                <span className="uppercase text-xs text-gray-400 font-['Rajdhani'] tracking-wider">Server Load</span>
                                <span className="text-neon-pink font-bold font-['Inter'] text-sm">45%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: '45%' }}
                                    transition={{ duration: 1.5, type: 'spring' }}
                                    className="h-full bg-neon-pink shadow-[0_0_10px_rgba(255,0,127,1)] relative"
                                >
                                    <div className="absolute inset-0 bg-white/50 w-2 blur-sm animate-pulse right-0" />
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Participant List Data Table */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-card overflow-hidden border-neon-purple/20"
            >
                <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
                    <h3 className="font-['Rajdhani'] text-xl font-bold flex items-center gap-2">
                        Participant Registry
                    </h3>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-black/30 border-b border-white/10">
                                <th className="p-4 font-['Rajdhani'] text-gray-400 uppercase tracking-widest text-sm font-bold">ID / Alias</th>
                                <th className="p-4 font-['Rajdhani'] text-gray-400 uppercase tracking-widest text-sm font-bold">Score Dev</th>
                                <th className="p-4 font-['Rajdhani'] text-gray-400 uppercase tracking-widest text-sm font-bold">Avg Response</th>
                                <th className="p-4 font-['Rajdhani'] text-gray-400 uppercase tracking-widest text-sm font-bold text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { name: 'Neo', score: '98%', time: '2.4s', status: 'Optimal', sColor: 'text-neon-blue' },
                                { name: 'Trinity', score: '95%', time: '2.8s', status: 'Optimal', sColor: 'text-neon-blue' },
                                { name: 'Cypher', score: '40%', time: '8.1s', status: 'Anomaly', sColor: 'text-red-500' },
                                { name: 'Morpheus', score: '88%', time: '3.5s', status: 'Stable', sColor: 'text-neon-purple' },
                            ].map((row, i) => (
                                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                    <td className="p-4 font-bold tracking-wide group-hover:text-glow-white"><span className="text-gray-500 mr-2 opacity-50 text-xs uppercase font-['Rajdhani']">#{1024 + i}</span>{row.name}</td>
                                    <td className="p-4 text-gray-300">{row.score}</td>
                                    <td className="p-4 text-gray-400 font-['Inter'] text-sm">{row.time}</td>
                                    <td className={`p-4 text-right font-['Rajdhani'] tracking-widest uppercase font-bold text-xs ${row.sColor}`}>{row.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default Analytics;
