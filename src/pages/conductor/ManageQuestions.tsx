import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Plus, Trash2, Edit2, Eye, Zap, Clock, ShieldCheck } from 'lucide-react';

const DUMMY_Q = [
    { id: 1, text: "What is the primary function of a reverse proxy?", type: 'MCQ', time: 15, powerups: true },
    { id: 2, text: "Explain the difference between mutable and immutable states.", type: 'MCQ', time: 20, powerups: false },
    { id: 3, text: "Define continuous deployment in CI/CD pipeline.", type: 'MCQ', time: 30, powerups: true },
];

const ManageQuestions = () => {
    const [questions, setQuestions] = useState(DUMMY_Q);

    const handleDelete = (id: number) => {
        setQuestions(q => q.filter(item => item.id !== id));
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-neon-purple/20 pb-6">
                <div>
                    <h1 className="text-4xl font-bold font-['Rajdhani'] text-glow-purple text-neon-purple flex items-center gap-3">
                        <Settings className="w-8 h-8" />
                        Arena Database
                    </h1>
                    <p className="text-gray-400 mt-2 font-['Inter'] tracking-wide">Protocol Alpha v2 Configuration</p>
                </div>

                <button className="bg-neon-blue/20 text-neon-blue border border-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.4)] hover:bg-neon-blue hover:text-white hover:shadow-[0_0_20px_rgba(0,243,255,0.8)] px-6 py-3 rounded-lg font-bold font-['Rajdhani'] uppercase tracking-widest flex items-center justify-center gap-2 transition-all">
                    <Plus className="w-5 h-5" />
                    Inject Node
                </button>
            </div>

            {/* Control Panel Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="glass-card p-4 border-l-2 border-l-neon-purple flex items-center justify-between">
                    <span className="text-xs uppercase text-gray-400 font-['Rajdhani']">Total Nodes</span>
                    <span className="text-2xl font-bold text-white">{questions.length}</span>
                </div>
                <div className="glass-card p-4 border-l-2 border-l-neon-blue flex items-center justify-between">
                    <span className="text-xs uppercase text-gray-400 font-['Rajdhani']">Est. Time</span>
                    <span className="text-xl font-bold text-white">~3 Min</span>
                </div>
                <div className="md:col-span-2 glass-card p-4 flex items-center gap-4 justify-around text-xs uppercase text-gray-400 font-['Rajdhani']">
                    <div className="flex flex-col items-center gap-2">
                        <Zap className="w-5 h-5 text-neon-pink" />
                        <span>Power-ups Allowed</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-neon-blue" />
                        <span>Anti-Cheat Active</span>
                    </div>
                </div>
            </div>

            {/* Nodes List */}
            <div className="space-y-4">
                <AnimatePresence>
                    {questions.map((q, idx) => (
                        <motion.div
                            layout
                            key={q.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, x: -50, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="glass-card p-6 border-white/5 hover:border-neon-purple/50 group transition-all relative overflow-hidden"
                        >
                            <div className="absolute inset-y-0 left-0 w-1 bg-neon-purple opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-neon-purple" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pl-4">
                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <span className="font-['Rajdhani'] text-xs font-bold bg-white/10 px-2 py-1 rounded text-gray-300">NODE {idx + 1}</span>
                                        <span className="font-['Rajdhani'] text-xs font-bold border border-neon-blue text-neon-blue px-2 py-1 rounded-sm shadow-[inset_0_0_5px_rgba(0,243,255,0.2)]">{q.type}</span>
                                    </div>
                                    <h3 className="text-xl font-['Rajdhani'] tracking-wide">{q.text}</h3>

                                    <div className="flex items-center gap-6 text-sm text-gray-500 font-['Inter']">
                                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {q.time}s Limit</span>
                                        <span className="flex items-center gap-1"><Zap className={`w-4 h-4 ${q.powerups ? 'text-neon-pink' : 'text-gray-600'}`} /> {q.powerups ? 'Enabled' : 'Disabled'}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button className="p-3 bg-white/5 hover:bg-neon-blue/20 hover:text-neon-blue rounded-lg transition-colors group/btn">
                                        <Eye className="w-5 h-5 text-gray-400 group-hover/btn:text-neon-blue transition-colors" />
                                    </button>
                                    <button className="p-3 bg-white/5 hover:bg-yellow-400/20 hover:text-yellow-400 rounded-lg transition-colors group/btn">
                                        <Edit2 className="w-5 h-5 text-gray-400 group-hover/btn:text-yellow-400 transition-colors" />
                                    </button>
                                    <button onClick={() => handleDelete(q.id)} className="p-3 bg-white/5 hover:bg-red-500/20 hover:text-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.5)] rounded-lg transition-all group/btn border hover:border-red-500 border-transparent">
                                        <Trash2 className="w-5 h-5 text-gray-400 group-hover/btn:text-red-500 transition-colors" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ManageQuestions;
