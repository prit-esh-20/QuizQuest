import { useState } from 'react';
import { motion } from 'framer-motion';
import { Crown, ArrowUp, ArrowDown, Star } from 'lucide-react';
import { useAuth } from '../../components/AuthContext';

const DUMMY_PLAYERS = [
    { id: 1, name: 'Neo', xp: 14500, avatar: 'blue', isUp: true, rankChange: 2 },
    { id: 2, name: 'Trinity', xp: 13800, avatar: 'purple', isUp: false, rankChange: 1 },
    { id: 3, name: 'Player_01', xp: 12450, avatar: 'pink', isUp: true, rankChange: 4, me: true },
    { id: 4, name: 'Morpheus', xp: 11200, avatar: 'blue', isUp: false, rankChange: 0 },
    { id: 5, name: 'Cypher', xp: 10500, avatar: 'purple', isUp: true, rankChange: 1 },
    { id: 6, name: 'Switch', xp: 9800, avatar: 'pink', isUp: false, rankChange: 2 },
    { id: 7, name: 'Apoc', xp: 8700, avatar: 'blue', isUp: true, rankChange: 3 },
    { id: 8, name: 'Dozer', xp: 7500, avatar: 'purple', isUp: false, rankChange: 1 },
];

const Leaderboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'weekly' | 'alltime'>('weekly');

    const leaderboardData = DUMMY_PLAYERS.map(player =>
        player.me && user ? { ...player, name: user.name } : player
    );

    return (
        <div className="max-w-4xl mx-auto flex flex-col h-full">
            {/* Header & Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-10">
                <h1 className="text-4xl font-bold font-['Rajdhani'] mb-6 md:mb-0">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple text-glow-purple">
                        Global Rankings
                    </span>
                </h1>

                <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 relative">
                    <motion.div
                        className="absolute inset-y-1 bg-neon-blue/20 rounded-lg shadow-neon-blue border border-neon-blue/50"
                        layoutId="activeTab"
                        initial={false}
                        animate={{
                            left: activeTab === 'weekly' ? '0.25rem' : '50%',
                            width: 'calc(50% - 0.25rem)'
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                    <button
                        onClick={() => setActiveTab('weekly')}
                        className={`w-32 py-2 text-center relative z-10 font-['Rajdhani'] font-bold tracking-widest uppercase transition-colors ${activeTab === 'weekly' ? 'text-neon-blue' : 'text-gray-400'}`}
                    >
                        Weekly
                    </button>
                    <button
                        onClick={() => setActiveTab('alltime')}
                        className={`w-32 py-2 text-center relative z-10 font-['Rajdhani'] font-bold tracking-widest uppercase transition-colors ${activeTab === 'alltime' ? 'text-neon-blue' : 'text-gray-400'}`}
                    >
                        All-Time
                    </button>
                </div>
            </div>

            {/* Top 3 Podium */}
            <div className="flex justify-center items-end gap-4 mb-16 h-48">
                {[1, 0, 2].map((idx) => {
                    const player = leaderboardData[idx];
                    if (!player) return null;

                    const isGold = idx === 0;
                    const isSilver = idx === 1;

                    const height = isGold ? 'h-32' : isSilver ? 'h-24' : 'h-20';
                    const glowColor = isGold ? 'neon-blue' : isSilver ? 'neon-purple' : 'neon-pink';
                    const crownColor = isGold ? 'text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]' : isSilver ? 'text-gray-300' : 'text-amber-600';

                    return (
                        <motion.div
                            key={player.id}
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: idx * 0.2 }}
                            className="flex flex-col items-center w-1/4 max-w-[120px]"
                        >
                            <div className="relative mb-2 flex flex-col items-center">
                                <Crown className={`w-8 h-8 ${crownColor} ${isGold ? 'animate-bounce' : ''} mb-2`} />
                                <div className={`w-16 h-16 rounded-full bg-white/5 border-2 border-${glowColor} flex items-center justify-center p-1 shadow-[0_0_15px_var(--tw-shadow-color)] shadow-${glowColor}/50 relative`}>
                                    <div className={`absolute inset-0 rounded-full border border-dashed border-${glowColor} animate-spin-slow opacity-50`} />
                                    <Star className={`w-8 h-8 text-${glowColor}`} />
                                </div>
                            </div>
                            <span className="font-['Rajdhani'] font-bold tracking-widest truncate w-full text-center text-sm">{player.name}</span>
                            <span className={`text-xs text-${glowColor} mb-2 font-['Inter']`}>{player.xp} XP</span>
                            <div className={`w-full ${height} glass-card border-t border-${glowColor}/50 bg-gradient-to-t from-transparent to-${glowColor}/10 flex justify-center items-start pt-4`}>
                                <span className={`font-['Rajdhani'] text-3xl font-bold opacity-50`}>{idx + 1}</span>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Ranking List */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-6 space-y-3 pr-2">
                {leaderboardData.map((player, idx) => (
                    <motion.div
                        key={player.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * idx }}
                        className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300
              ${player.me ? 'bg-neon-blue/10 border-neon-blue shadow-[inset_0_0_10px_rgba(0,243,255,0.2)]' : 'glass-card border-white/5 hover:border-white/20'}
            `}
                    >
                        {/* Rank Position */}
                        <div className="w-12 text-center font-['Rajdhani'] text-xl font-bold opacity-70">
                            #{idx + 1}
                        </div>

                        {/* Avatar & Info */}
                        <div className="flex items-center gap-4 flex-1">
                            <div className={`w-10 h-10 rounded-full bg-white/5 border border-neon-${player.avatar} flex items-center justify-center`}>
                                <span className="text-xs uppercase font-bold text-gray-300">{player.name.substring(0, 2)}</span>
                            </div>
                            <div>
                                <h4 className={`font-bold tracking-wide ${player.me ? 'text-neon-blue text-glow-blue' : ''}`}>{player.name}</h4>
                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                    <span>Level {Math.floor(player.xp / 500)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-6">
                            <div className="text-right font-['Rajdhani']">
                                <div className="font-bold text-lg">{player.xp} <span className="text-xs text-neon-purple uppercase">XP</span></div>
                            </div>

                            <div className="w-16 flex items-center justify-end gap-1 font-['Inter'] text-sm">
                                {player.rankChange > 0 ? (
                                    <>
                                        <ArrowUp className="w-4 h-4 text-green-400" />
                                        <span className="text-green-400">{player.rankChange}</span>
                                    </>
                                ) : player.rankChange < 0 ? (
                                    <>
                                        <ArrowDown className="w-4 h-4 text-red-500" />
                                        <span className="text-red-500">{Math.abs(player.rankChange)}</span>
                                    </>
                                ) : (
                                    <span className="text-gray-500">-</span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;
