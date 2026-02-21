import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Target, Zap } from 'lucide-react';

const MOCK_QUESTIONS = [
    {
        text: "Which protocol is used for secure web traffic?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correctIndex: 2
    },
    {
        text: "What does CSS stand for in web development?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Simple Styles"],
        correctIndex: 1
    },
    {
        text: "Which of the following is a React hook?",
        options: ["useData", "useFetch", "useState", "useRender"],
        correctIndex: 2
    },
    {
        text: "In JavaScript, what represents a lack of value?",
        options: ["null", "undefined", "NaN", "false"],
        correctIndex: 0
    }
];

export default function HeroInteractive() {
    const [questionIndex, setQuestionIndex] = useState(0);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [xpGained, setXpGained] = useState(false);

    const currentQuestion = MOCK_QUESTIONS[questionIndex];

    // Subtle 3D tilt effect state
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setMousePos({ x, y });
    };

    const handleMouseLeave = () => {
        setMousePos({ x: 0, y: 0 });
    };

    const handleSelect = (idx: number) => {
        if (isAnswered) return;
        setSelectedId(idx);
        setIsAnswered(true);

        if (idx === currentQuestion.correctIndex) {
            setTimeout(() => {
                setXpGained(true);
            }, 600);
        } else {
            // Un-select after a delay to allow trying again if failed, or just keep it failed (let's allow retry for fun)
            setTimeout(() => {
                setIsAnswered(false);
                setSelectedId(null);
            }, 1200);
        }
    };

    const reset = () => {
        setIsAnswered(false);
        setSelectedId(null);
        setXpGained(false);
        // Pick a random question that isn't the current one
        let nextIndex = questionIndex;
        while (nextIndex === questionIndex) {
            nextIndex = Math.floor(Math.random() * MOCK_QUESTIONS.length);
        }
        setQuestionIndex(nextIndex);
    };

    return (
        <motion.div
            className="w-full max-w-sm mx-auto relative cursor-pointer perspective-1000 z-30"
            animate={{
                y: [0, -15, 0]
            }}
            transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* 3D Tilting Card container */}
            <motion.div
                className={`glass-card p-6 md:p-8 rounded-2xl border transition-colors duration-500 overflow-hidden relative shadow-2xl
                 ${xpGained ? 'border-neon-purple shadow-[0_0_30px_rgba(176,38,255,0.4)]' : 'border-white/10 shadow-[0_0_30px_rgba(0,243,255,0.1)] hover:border-neon-blue/50'}`}
                animate={{
                    rotateY: mousePos.x * 10,
                    rotateX: -mousePos.y * 10,
                }}
                transition={{ type: "spring", stiffness: 100, damping: 30 }}
            >
                {/* Background glow sweep */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white-[0.03] to-transparent opacity-50 pointer-events-none" />

                {/* Progress/Top Bar */}
                <div className="flex justify-between items-center mb-6 relative z-10">
                    <div className="flex items-center gap-2">
                        <Target className={`w-5 h-5 ${xpGained ? 'text-neon-purple' : 'text-neon-blue'} drop-shadow-md`} />
                        <span className="font-['Rajdhani'] font-bold text-gray-300 uppercase tracking-widest text-sm text-glow-blue">Live Preview</span>
                    </div>
                    <div className="flex items-center gap-1 font-['Inter'] text-xs text-gray-400">
                        <Zap className={`w-4 h-4 ${xpGained ? 'text-neon-pink' : 'text-gray-500'}`} />
                        <span className={xpGained ? 'text-neon-pink' : ''}>+50 XP</span>
                    </div>
                </div>

                {/* Question */}
                <h3 className="font-['Rajdhani'] text-xl md:text-2xl font-bold mb-6 text-white leading-tight relative z-10">
                    {currentQuestion.text}
                </h3>

                {/* Options */}
                <div className="space-y-3 relative z-10">
                    {currentQuestion.options.map((opt, idx) => {
                        const isSelected = selectedId === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;
                        const showResult = isAnswered && isSelected;

                        let optClass = "border-white/10 bg-white/5 hover:bg-white/10 text-gray-300";
                        if (showResult) {
                            if (isCorrect) optClass = "border-neon-purple bg-neon-purple/20 text-white shadow-[0_0_15px_rgba(176,38,255,0.5)]";
                            else optClass = "border-red-500/50 bg-red-500/10 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]";
                        } else if (isAnswered && isCorrect && xpGained) {
                            // Show correct answer if finished
                            optClass = "border-neon-purple/50 bg-neon-purple/10 text-white";
                        }

                        return (
                            <motion.button
                                key={idx}
                                whileHover={!isAnswered ? { scale: 1.02, x: 5 } : {}}
                                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                                onClick={() => handleSelect(idx)}
                                disabled={isAnswered}
                                className={`w-full p-4 rounded-xl border text-left font-['Inter'] text-sm md:text-base font-semibold transition-all duration-300 flex justify-between items-center ${optClass}`}
                            >
                                <span>{opt}</span>
                                {showResult && isCorrect && <Check className="w-5 h-5 text-neon-purple drop-shadow-md" />}
                            </motion.button>
                        );
                    })}
                </div>

                {/* XP Overlay Animation */}
                <AnimatePresence>
                    {xpGained && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5, y: 50 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-20 rounded-2xl"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="absolute w-40 h-40 border-[2px] border-dashed border-neon-purple rounded-full opacity-30"
                            />
                            <div className="w-20 h-20 rounded-full bg-neon-purple/20 border-2 border-neon-purple flex items-center justify-center shadow-[0_0_30px_rgba(176,38,255,0.6)] mb-4">
                                <Check className="w-10 h-10 text-white" />
                            </div>
                            <h4 className="text-3xl font-bold font-['Rajdhani'] text-white text-glow-purple mb-1">+50 XP</h4>
                            <p className="text-neon-pink font-['Inter'] text-sm uppercase tracking-widest font-bold">Accuracy Bonus</p>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={reset}
                                className="mt-6 px-6 py-2 border border-neon-blue text-neon-blue rounded-full font-['Rajdhani'] font-bold text-sm tracking-widest uppercase hover:bg-neon-blue/10 transition-colors"
                            >
                                Reset Demo
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Ambient Base Shadow */}
            <div className={`absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-10 rounded-full blur-2xl transition-colors duration-500 -z-10
                ${xpGained ? 'bg-neon-purple/40' : 'bg-neon-blue/30'}`} />
        </motion.div>
    );
}
