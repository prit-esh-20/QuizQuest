import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../components/AuthContext';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isFocused, setIsFocused] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);
    const [emailValid, setEmailValid] = useState<boolean | null>(null);
    const navigate = useNavigate();
    const { login, signup } = useAuth();

    const validateEmail = (val: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setEmailValid(val.length > 0 ? re.test(val) : null);
    };

    const getPasswordStrength = () => {
        if (!password) return { label: '', color: '' };
        if (password.length < 6) return { label: 'Weak', color: 'text-neon-pink' };
        if (password.match(/[A-Z]/) && password.match(/[0-9]/)) return { label: 'Strong', color: 'text-neon-blue' };
        return { label: 'Medium', color: 'text-neon-purple' };
    };

    const strength = getPasswordStrength();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isLogin) {
            login(email);
            navigate('/participant/dashboard');
        } else {
            signup(name, email);
            navigate('/participant/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] rounded-full bg-neon-blue/10 blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.1, 0.15, 0.1],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-neon-purple/10 blur-[120px]"
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Back Link */}
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 font-['Rajdhani'] uppercase tracking-widest text-sm group"
                >
                    <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Grid
                </button>

                <div className="glass-card p-8 md:p-10 border-t-4 border-t-neon-blue rounded-2xl shadow-2xl relative overflow-hidden">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold font-['Rajdhani'] mb-3 text-glow-blue tracking-wider">
                            {isLogin ? 'IDENTITY CHECK' : 'JOIN QUIZQUEST'}
                        </h2>
                        <p className="text-gray-400 font-['Inter'] text-sm tracking-wide">
                            {isLogin ? 'Provide credentials to access your terminal' : 'Set up your account to enter the arena.'}
                        </p>
                    </div>

                    {/* Mode Toggle */}
                    <div className="space-y-2 mb-8">
                        <div className="flex justify-between items-end px-2">
                            <span className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">
                                {isLogin ? 'Already registered?' : 'New to QuizQuest?'}
                            </span>
                        </div>
                        <div className="flex p-1 bg-white/5 rounded-xl border border-white/10 relative">
                            <motion.div
                                className="absolute inset-y-1 bg-neon-blue/20 border border-neon-blue/30 rounded-lg shadow-[0_0_15px_rgba(0,243,255,0.2)]"
                                initial={false}
                                animate={{
                                    x: isLogin ? 0 : '100%',
                                    width: '50%'
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                            <button
                                onClick={() => setIsLogin(true)}
                                className={`flex-1 py-2 font-['Rajdhani'] font-bold uppercase tracking-widest text-sm relative z-10 transition-colors ${isLogin ? 'text-white' : 'text-gray-500'}`}
                            >
                                Login
                            </button>
                            <button
                                onClick={() => setIsLogin(false)}
                                className={`flex-1 py-2 font-['Rajdhani'] font-bold uppercase tracking-widest text-sm relative z-10 transition-colors ${!isLogin ? 'text-white' : 'text-gray-500'}`}
                            >
                                Sign Up
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <AnimatePresence mode="wait">
                            {!isLogin && (
                                <motion.div
                                    key="name"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="relative overflow-hidden"
                                >
                                    <div className="relative pt-6">
                                        <input
                                            type="text"
                                            required={!isLogin}
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            onFocus={() => setIsFocused('name')}
                                            onBlur={() => setIsFocused(null)}
                                            className="w-full bg-transparent border-b-2 border-white/10 text-white font-['Inter'] px-10 py-2 outline-none transition-all focus:border-neon-blue"
                                            placeholder="User Alias"
                                        />
                                        <User className={`absolute left-2 top-8 w-5 h-5 transition-colors ${isFocused === 'name' ? 'text-neon-blue' : 'text-gray-500'}`} />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="relative pt-6">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    validateEmail(e.target.value);
                                }}
                                onFocus={() => setIsFocused('email')}
                                onBlur={() => setIsFocused(null)}
                                className={`w-full bg-transparent border-b-2 text-white font-['Inter'] px-10 py-2 outline-none transition-all 
                                    ${emailValid === true ? 'border-neon-blue shadow-[0_1px_0_0_rgba(0,243,255,0.5)]' :
                                        emailValid === false ? 'border-neon-pink shadow-[0_1px_0_0_rgba(255,0,127,0.5)]' :
                                            'border-white/10 focus:border-neon-blue'}`}
                                placeholder="Neural Address (Email)"
                            />
                            <Mail className={`absolute left-2 top-8 w-5 h-5 transition-colors 
                                ${emailValid === true ? 'text-neon-blue' :
                                    emailValid === false ? 'text-neon-pink' :
                                        isFocused === 'email' ? 'text-neon-blue' : 'text-gray-500'}`} />
                        </div>

                        <div className="relative pt-6 pb-2">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                onFocus={() => setIsFocused('password')}
                                onBlur={() => setIsFocused(null)}
                                className="w-full bg-transparent border-b-2 border-white/10 text-white font-['Inter'] px-10 pt-2 pb-3 outline-none transition-all focus:border-neon-blue"
                                placeholder="Security Key"
                            />
                            <Lock className={`absolute left-2 top-8 w-5 h-5 transition-colors ${isFocused === 'password' ? 'text-neon-blue' : 'text-gray-500'}`} />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 top-8 text-white hover:text-neon-blue transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>

                            {/* Strength Indicator */}
                            <AnimatePresence>
                                {password && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-2 mt-2 px-2"
                                    >
                                        <div className="flex gap-1">
                                            {[1, 2, 3].map((i) => (
                                                <div
                                                    key={i}
                                                    className={`h-1 w-6 rounded-full transition-all duration-300 ${(strength.label === 'Weak' && i === 1) ? 'bg-neon-pink shadow-neon-pink' :
                                                        (strength.label === 'Medium' && i <= 2) ? 'bg-neon-purple shadow-neon-purple' :
                                                            (strength.label === 'Strong') ? 'bg-neon-blue shadow-neon-blue' : 'bg-white/10'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                        <span className={`text-[10px] font-bold uppercase tracking-widest ${strength.color}`}>
                                            {strength.label}
                                        </span>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>


                        {isLogin && (
                            <div className="flex justify-end">
                                <button type="button" className="text-xs text-gray-500 hover:text-neon-pink transition-colors font-['Inter'] uppercase tracking-widest font-bold">
                                    Forgot Passphrase?
                                </button>
                            </div>
                        )}

                        <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(0, 243, 255, 0.4)' }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full bg-neon-blue text-background py-4 rounded-xl font-bold font-['Rajdhani'] uppercase tracking-widest text-lg flex items-center justify-center gap-2 transition-all mt-4"
                            type="submit"
                        >
                            {isLogin ? 'Access System' : 'Activate Profile'}
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>
                    </form>

                    <p className="mt-8 text-center text-xs text-gray-500 font-['Inter'] uppercase tracking-widest leading-relaxed">
                        By creating an account, you agree to our <span className="text-neon-blue cursor-pointer">Terms</span> and <span className="text-neon-purple cursor-pointer">Privacy Policy</span>.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Auth;
