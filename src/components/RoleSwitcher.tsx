import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, User, ShieldCheck } from 'lucide-react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';

export default function RoleSwitcher() {
    const { user, activeRole, switchRole } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!user) return null;

    const handleSwitch = (role: 'participant' | 'conductor') => {
        switchRole(role);
        setIsOpen(false);
        navigate(role === 'participant' ? '/participant/dashboard' : '/conductor/dashboard');
    };

    const activeLabel = activeRole === 'participant' ? 'Participant' : 'Conductor';
    const activeColor = activeRole === 'participant' ? 'text-neon-blue' : 'text-neon-purple';
    const activeGlow = activeRole === 'participant' ? 'shadow-neon-blue' : 'shadow-neon-purple';

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-3 px-4 py-2 glass-card rounded-xl border border-white/10 hover:border-white/20 transition-all ${isOpen ? activeGlow : ''}`}
            >
                <div className={`p-1.5 rounded-lg bg-white/5 ${activeColor}`}>
                    {activeRole === 'participant' ? <User className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                </div>
                <div className="text-left">
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none mb-1">Mode</p>
                    <p className={`text-sm font-bold font-['Rajdhani'] uppercase tracking-wider leading-none flex items-center gap-1 ${activeColor}`}>
                        {activeLabel}
                        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </p>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-52 glass-card border border-white/10 rounded-xl overflow-hidden shadow-2xl z-50 p-2"
                    >
                        <div className="space-y-1">
                            <button
                                onClick={() => handleSwitch('participant')}
                                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${activeRole === 'participant' ? 'bg-neon-blue/10 text-neon-blue' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                            >
                                <User className="w-4 h-4" />
                                <span className="font-['Rajdhani'] font-bold uppercase tracking-wider text-sm">Participant</span>
                            </button>

                            {user.roles.includes('conductor') ? (
                                <button
                                    onClick={() => handleSwitch('conductor')}
                                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${activeRole === 'conductor' ? 'bg-neon-purple/10 text-neon-purple' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                                >
                                    <ShieldCheck className="w-4 h-4" />
                                    <span className="font-['Rajdhani'] font-bold uppercase tracking-wider text-sm">Conductor</span>
                                </button>
                            ) : (
                                <button
                                    onClick={() => {
                                        setIsOpen(false);
                                        navigate('/participant/dashboard');
                                    }}
                                    className="w-full flex items-center justify-between p-3 rounded-lg text-gray-500 hover:bg-white/5 hover:text-gray-300 transition-all border border-dashed border-white/10 mt-2 group"
                                >
                                    <div className="flex items-center gap-3">
                                        <ShieldCheck className="w-4 h-4 opacity-50 group-hover:text-neon-purple transition-colors" />
                                        <span className="font-['Rajdhani'] font-bold uppercase tracking-wider text-sm">Unlock Conductor</span>
                                    </div>
                                    <div className="w-2 h-2 rounded-full bg-neon-purple shadow-neon-purple animate-pulse" />
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
