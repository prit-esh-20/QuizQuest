import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Settings } from 'lucide-react';

const RoleSelection = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center mb-16"
            >
                <h1 className="text-5xl md:text-7xl font-bold mb-4 font-['Rajdhani']">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-glow-purple">
                        QuizQuest
                    </span>
                </h1>
                <p className="text-xl text-gray-400 max-w-md mx-auto">
                    Enter the grid. Choose your path.
                </p>
            </motion.div>

            <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl justify-center">
                {/* Participant Card */}
                <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    onClick={() => navigate('/participant/dashboard')}
                    className="flex-1 glass-card p-8 flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden transition-all duration-300 hover:shadow-neon-blue hover:border-neon-blue/50"
                >
                    <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-24 h-24 rounded-full bg-neon-blue/10 flex items-center justify-center mb-6 group-hover:bg-neon-blue/20 transition-colors shadow-[0_0_30px_rgba(0,243,255,0.2)] group-hover:shadow-[0_0_50px_rgba(0,243,255,0.5)]">
                        <Gamepad2 className="w-12 h-12 text-neon-blue" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2 text-glow-blue font-['Rajdhani']">Participant</h2>
                    <p className="text-gray-400 text-center">Join the arena, earn XP, and conquer the leaderboards.</p>
                </motion.div>

                {/* Conductor Card */}
                <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    onClick={() => navigate('/conductor/dashboard')}
                    className="flex-1 glass-card p-8 flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden transition-all duration-300 hover:shadow-neon-purple hover:border-neon-purple/50"
                >
                    <div className="absolute inset-0 bg-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-24 h-24 rounded-full bg-neon-purple/10 flex items-center justify-center mb-6 group-hover:bg-neon-purple/20 transition-colors shadow-[0_0_30px_rgba(176,38,255,0.2)] group-hover:shadow-[0_0_50px_rgba(176,38,255,0.5)]">
                        <Settings className="w-12 h-12 text-neon-purple" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2 text-glow-purple font-['Rajdhani']">Conductor</h2>
                    <p className="text-gray-400 text-center">Design challenges, monitor live stats, and orchestrate the ultimate test.</p>
                </motion.div>
            </div>
        </div>
    );
};

export default RoleSelection;
