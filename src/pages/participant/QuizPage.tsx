import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Clock, Target, Star } from 'lucide-react';

const DUMMY_QUESTIONS = [
    {
        question: "What does the 'T' in TCP stand for?",
        options: ["Technical", "Transmission", "Terminal", "Transfer"],
        correct: 1
    },
    {
        question: "Which language is primarily used for Ethereum smart contracts?",
        options: ["Rust", "Python", "Solidity", "Go"],
        correct: 2
    },
    {
        question: "What is the Big O notation for a binary search tree lookup?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
        correct: 2
    }
];

const QuizPage = () => {
    const [currentIdx, setCurrentIdx] = useState(0);
    const [timeLeft, setTimeLeft] = useState(15);
    const [score, setScore] = useState(0);
    const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        let timer: ReturnType<typeof setInterval>;
        if (timeLeft > 0 && selectedOpt === null) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0 && selectedOpt === null) {
            handleNext();
        }
        return () => clearInterval(timer);
    }, [timeLeft, selectedOpt]);

    const handleSelect = (idx: number) => {
        if (selectedOpt !== null) return;
        setSelectedOpt(idx);
        if (idx === DUMMY_QUESTIONS[currentIdx].correct) {
            setScore(prev => prev + 100 + (timeLeft * 10));
        }
        setTimeout(handleNext, 1500);
    };

    const handleNext = () => {
        if (currentIdx < DUMMY_QUESTIONS.length - 1) {
            setCurrentIdx(prev => prev + 1);
            setSelectedOpt(null);
            setTimeLeft(15);
        } else {
            navigate(`/participant/result/${id || 'done'}`);
        }
    };

    const currentQ = DUMMY_QUESTIONS[currentIdx];

    return (
        <div className="flex flex-col h-full relative">
            {/* Top HUD */}
            <div className="flex justify-between items-center mb-12">
                <div className="glass-card px-6 py-2 border-neon-blue inline-block">
                    <span className="text-gray-400 font-['Rajdhani'] uppercase tracking-widest text-sm mr-2">Score</span>
                    <motion.span
                        key={score}
                        initial={{ scale: 1.5, color: '#00f3ff' }}
                        animate={{ scale: 1, color: '#fff' }}
                        className="text-2xl font-bold font-['Rajdhani'] text-glow-blue"
                    >
                        {score}
                    </motion.span>
                </div>

                {/* Circular Timer */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                        <circle cx="40" cy="40" r="36" className="stroke-white/10" strokeWidth="4" fill="none" />
                        <motion.circle
                            cx="40" cy="40" r="36"
                            className={timeLeft <= 5 ? "stroke-neon-pink drop-shadow-neon-pink" : "stroke-neon-blue drop-shadow-neon-blue"}
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray="226"
                            strokeDashoffset={226 - (226 * timeLeft) / 15}
                            animate={{ strokeDashoffset: 226 - (226 * timeLeft) / 15 }}
                            transition={{ duration: 1, ease: 'linear' }}
                        />
                    </svg>
                    <span className={`text-2xl font-bold font-['Rajdhani'] ${timeLeft <= 5 ? 'text-glow-pink text-neon-pink animate-pulse' : 'text-glow-blue text-white'}`}>
                        {timeLeft}
                    </span>
                </div>
            </div>

            {/* Main Play Area */}
            <div className="flex-1 flex flex-col items-center justify-center w-full max-w-3xl mx-auto z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIdx}
                        initial={{ opacity: 0, x: 50, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="w-full text-center"
                    >
                        {/* Question */}
                        <div className="glass-card mb-8 p-10 relative overflow-hidden ring-1 ring-neon-blue/30 mx-4">
                            <div className="absolute inset-0 bg-neon-blue/5 pointer-events-none" />
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-blue/20 rounded-full blur-[50px] pointer-events-none" />

                            <h2 className="text-3xl md:text-4xl font-bold font-['Rajdhani'] tracking-wide leading-relaxed text-glow-blue relative z-10">
                                {currentQ.question}
                            </h2>
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-4">
                            {currentQ.options.map((opt, i) => {
                                const isCorrect = i === currentQ.correct;
                                const isSelected = selectedOpt === i;

                                let btnStateClass = "bg-white/5 border-white/10 hover:border-neon-blue hover:shadow-[inset_0_0_15px_rgba(0,243,255,0.2)]"; // default

                                if (selectedOpt !== null) {
                                    if (isSelected && isCorrect) btnStateClass = "bg-neon-blue/20 border-neon-blue shadow-neon-blue text-glow-blue";
                                    else if (isSelected && !isCorrect) btnStateClass = "bg-neon-pink/20 border-neon-pink shadow-neon-pink text-glow-pink";
                                    else if (isCorrect) btnStateClass = "border-neon-blue text-glow-blue";
                                    else btnStateClass = "opacity-50 pointer-events-none border-white/5";
                                }

                                return (
                                    <motion.button
                                        key={i}
                                        disabled={selectedOpt !== null}
                                        onClick={() => handleSelect(i)}
                                        whileHover={selectedOpt === null ? { scale: 1.02 } : {}}
                                        whileTap={selectedOpt === null ? { scale: 0.98 } : {}}
                                        className={`glass-card p-6 text-xl tracking-wider transition-all duration-300 relative overflow-hidden group border-l-4 font-['Inter'] 
                      ${btnStateClass} 
                      ${selectedOpt === null ? 'border-l-transparent hover:border-l-neon-blue' : ''}
                    `}
                                    >
                                        {/* Hover Glow Effect */}
                                        {selectedOpt === null && (
                                            <div className="absolute inset-0 bg-neon-blue/0 group-hover:bg-neon-blue/10 transition-colors pointer-events-none" />
                                        )}
                                        <span className="relative z-10">{opt}</span>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Power-ups (Bottom) */}
            <div className="flex justify-center gap-6 mt-12 pb-8">
                {[
                    { icon: Target, label: '50/50', color: 'text-neon-blue' },
                    { icon: Clock, label: '+10s', color: 'text-neon-purple' },
                    { icon: Star, label: '2X XP', color: 'text-yellow-400' },
                ].map((power, i) => (
                    <motion.button
                        key={i}
                        whileHover={{ y: -5, scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`flex flex-col items-center gap-2 group cursor-pointer transition-all duration-300`}
                    >
                        <div className={`w-14 h-14 rounded-full glass-card border border-white/10 flex items-center justify-center 
              group-hover:border-${power.color.split('-')[1]}-${power.color.split('-')[2] || '400'} 
              group-hover:shadow-[0_0_20px_var(--tw-shadow-color)] shadow-${power.color.split('-')[1]}-400/50`}
                        >
                            <power.icon className={`w-6 h-6 ${power.color}`} />
                        </div>
                        <span className={`text-xs uppercase tracking-widest text-gray-400 group-hover:${power.color} transition-colors font-['Rajdhani']`}>
                            {power.label}
                        </span>
                    </motion.button>
                ))}
            </div>
        </div>
    );
};

export default QuizPage;
