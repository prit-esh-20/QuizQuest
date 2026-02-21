import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings2, Clock, Zap, Save, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const difficulties = [
    { level: 'Novice', color: 'neon-blue' },
    { level: 'Adept', color: 'neon-purple' },
    { level: 'Expert', color: 'neon-pink' },
];

const CreateQuiz = () => {
    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [difficulty, setDifficulty] = useState('Novice');
    const [time, setTime] = useState(15);
    const [xp, setXp] = useState(100);
    const [isSaved, setIsSaved] = useState(false);

    const handleSave = () => {
        setIsSaved(true);
        setTimeout(() => {
            navigate('/conductor/manage/1');
        }, 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex items-center gap-4 mb-10 border-b border-neon-purple/30 pb-4">
                <Settings2 className="w-8 h-8 text-neon-purple" />
                <h1 className="text-4xl font-bold font-['Rajdhani'] text-glow-purple text-neon-purple">
                    Arena Configurator
                </h1>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 border-t-4 border-t-neon-purple border-white/10 relative overflow-hidden group"
            >
                {/* Glow background */}
                <div className={`absolute top-0 left-0 w-64 h-64 bg-neon-${difficulty === 'Novice' ? 'blue' : difficulty === 'Adept' ? 'purple' : 'pink'}/5 rounded-full blur-[80px] pointer-events-none transition-colors duration-500`} />

                <div className="relative z-10 space-y-8">
                    {/* Title Config */}
                    <div>
                        <label className="block text-sm font-['Rajdhani'] text-gray-400 uppercase tracking-widest mb-2">Simulation Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full bg-black/50 border border-white/20 p-4 rounded-xl text-white font-['Inter'] outline-none focus:border-neon-purple transition-all focus:shadow-[0_0_15px_rgba(176,38,255,0.3)] placeholder-gray-600"
                            placeholder="e.g. Protocol Alpha v2"
                        />
                    </div>

                    {/* Difficulty Config */}
                    <div>
                        <label className="block text-sm font-['Rajdhani'] text-gray-400 uppercase tracking-widest mb-2">Threat Level</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {difficulties.map((diff) => (
                                <button
                                    key={diff.level}
                                    onClick={() => setDifficulty(diff.level)}
                                    className={`p-4 rounded-xl font-bold font-['Rajdhani'] uppercase tracking-widest transition-all duration-300 border-2 
                    ${difficulty === diff.level
                                            ? `bg-${diff.color}/10 border-${diff.color} text-${diff.color} shadow-[inset_0_0_15px_var(--tw-shadow-color)] shadow-${diff.color}/30 text-glow-${diff.color.replace('neon-', '')}`
                                            : 'bg-black/30 border-white/5 text-gray-500 hover:border-white/20'
                                        }
                  `}
                                >
                                    {diff.level}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Parameters */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-sm font-['Rajdhani'] text-gray-400 uppercase tracking-widest">
                                <Clock className="w-4 h-4 text-neon-blue" />
                                Time Constraint (s)
                            </label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="5"
                                    max="60"
                                    step="5"
                                    value={time}
                                    onChange={(e) => setTime(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-blue outline-none"
                                />
                                <span className="w-12 text-center font-bold font-['Rajdhani'] text-neon-blue text-xl">{time}</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="flex items-center gap-2 text-sm font-['Rajdhani'] text-gray-400 uppercase tracking-widest">
                                <Zap className="w-4 h-4 text-neon-pink" />
                                Base XP Reward
                            </label>
                            <div className="flex items-center gap-4">
                                <input
                                    type="range"
                                    min="50"
                                    max="500"
                                    step="50"
                                    value={xp}
                                    onChange={(e) => setXp(Number(e.target.value))}
                                    className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-neon-pink outline-none"
                                />
                                <span className="w-12 text-center font-bold font-['Rajdhani'] text-neon-pink text-xl">{xp}</span>
                            </div>
                        </div>
                    </div>

                    {/* Action */}
                    <div className="pt-8 border-t border-white/10 flex justify-end">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleSave}
                            disabled={!title || isSaved}
                            className={`px-10 py-4 rounded-xl font-bold font-['Rajdhani'] text-xl uppercase tracking-widest flex items-center gap-3 transition-all
                ${isSaved ? 'bg-green-500/20 text-green-400 border-2 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]' :
                                    title ? 'bg-neon-purple border border-neon-purple text-white shadow-[0_0_20px_rgba(176,38,255,0.6)] hover:bg-neon-purple/80 hover:shadow-[0_0_30px_rgba(176,38,255,0.8)]' :
                                        'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                                }
              `}
                        >
                            {isSaved ? <CheckCircle2 className="w-6 h-6 animate-pulse" /> : <Save className="w-6 h-6" />}
                            {isSaved ? 'Deployed' : 'Deploy Arena'}
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default CreateQuiz;
