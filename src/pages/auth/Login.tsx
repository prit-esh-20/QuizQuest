import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react';

const Login = ({ role }: { role: 'participant' | 'conductor' }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState<string | null>(null);
    const navigate = useNavigate();

    const isParticipant = role === 'participant';
    const themeColor = isParticipant ? 'neon-blue' : 'neon-purple';
    const textColor = isParticipant ? 'text-neon-blue' : 'text-neon-purple';
    const glowText = isParticipant ? 'text-glow-blue' : 'text-glow-purple';
    const borderFocus = isParticipant ? 'border-neon-blue' : 'border-neon-purple';
    const shadowFocus = isParticipant ? 'shadow-neon-blue' : 'shadow-neon-purple';
    const bgFocus = isParticipant ? 'bg-neon-blue' : 'bg-neon-purple';

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (isParticipant) {
            navigate('/participant/dashboard');
        } else {
            navigate('/conductor/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            {/* Subtle animated background lighting specific to role */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className={`absolute w-[40rem] h-[40rem] rounded-full blur-[100px] ${isParticipant ? 'bg-neon-blue/20' : 'bg-neon-purple/20'}`}
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`glass-card p-10 w-full max-w-md relative z-10 border-t-4 ${isParticipant ? 'border-t-neon-blue' : 'border-t-neon-purple'}`}
            >
                <button
                    onClick={() => navigate('/login')}
                    className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                <div className="text-center mb-10 mt-4">
                    <h2 className={`text-4xl font-bold font-['Rajdhani'] mb-2 ${glowText}`}>
                        {isParticipant ? 'Player Login' : 'Admin Access'}
                    </h2>
                    <p className="text-gray-400">Initialize sequence to continue</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-8">
                    <div className="relative">
                        <input
                            type="text"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onFocus={() => setIsFocused('email')}
                            onBlur={() => setIsFocused(null)}
                            className="w-full bg-transparent border-b-2 border-gray-600 text-white font-['Inter'] px-1 py-2 outline-none transition-colors peer focus:border-transparent placeholder-transparent"
                            placeholder="Enter your ID"
                            required
                        />
                        {/* Animated underline */}
                        <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-${themeColor} transition-all duration-300 ${isFocused === 'email' || email ? 'w-full' : ''} ${isFocused === 'email' ? shadowFocus : ''}`} />

                        <label
                            htmlFor="email"
                            className={`absolute left-0 transition-all duration-300 pointer-events-none
                ${isFocused === 'email' || email ? '-top-6 text-sm ' + textColor : 'top-2 text-gray-400'}
              `}
                        >
                            System ID (Email)
                        </label>
                    </div>

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onFocus={() => setIsFocused('password')}
                            onBlur={() => setIsFocused(null)}
                            className="w-full bg-transparent border-b-2 border-gray-600 text-white font-['Inter'] px-1 py-2 pr-8 outline-none transition-colors peer focus:border-transparent placeholder-transparent"
                            placeholder="Password"
                            required
                        />
                        <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-${themeColor} transition-all duration-300 ${isFocused === 'password' || password ? 'w-full' : ''} ${isFocused === 'password' ? shadowFocus : ''}`} />

                        <label
                            htmlFor="password"
                            className={`absolute left-0 transition-all duration-300 pointer-events-none
                ${isFocused === 'password' || password ? '-top-6 text-sm ' + textColor : 'top-2 text-gray-400'}
              `}
                        >
                            Passcode
                        </label>
                        
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-0 top-2 text-gray-400 hover:text-white transition-colors"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>

                    <p className="text-xs text-gray-500 text-center mt-2">
                        All users start as Participants. You can unlock Conductor mode anytime.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-full py-4 rounded-xl mt-8 font-bold tracking-wider uppercase font-['Rajdhani'] transition-all 
              ${bgFocus} text-background hover:${shadowFocus} border ${borderFocus} bg-opacity-90 hover:bg-opacity-100 flex items-center justify-center`}
                        type="submit"
                    >
                        Authenticate
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
