import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import HeroInteractive from '../components/HeroInteractive';
import { ChevronRight, Target, Gamepad2, Layers } from 'lucide-react';
import { useAuth } from '../components/AuthContext';

const LandingPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen relative flex flex-col z-10 w-full overflow-hidden">
            {/* Glow Layer */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent to-transparent z-[-1]" />

            {/* Navigation Bar */}
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="sticky top-0 z-50 w-full glass-card rounded-none border-b border-white/5 px-6 md:px-12 py-5 flex items-center justify-between backdrop-blur-md bg-opacity-80"
            >
                <div className="flex items-center gap-2 cursor-pointer pt-1" onClick={() => window.scrollTo(0, 0)}>
                    <span className="text-3xl font-bold font-['Rajdhani'] text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-glow-blue tracking-widest drop-shadow-md">
                        QuizQuest
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-10 mt-1">
                    {['Features', 'Leaderboard', 'About'].map((item) => (
                        <button
                            key={item}
                            onClick={() => {
                                const element = document.getElementById(item.toLowerCase());
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="group relative text-gray-300 hover:text-white font-['Rajdhani'] uppercase tracking-widest text-sm transition-colors cursor-pointer"
                        >
                            <span className="relative z-10 tracking-widest">{item}</span>
                            <span className="absolute -bottom-2 left-0 w-0 h-[2px] bg-neon-blue transition-all duration-300 group-hover:w-full shadow-neon-blue rounded" />
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-3 md:gap-6 mt-1">
                    <button
                        onClick={() => navigate('/auth')}
                        className="hidden sm:block group relative text-gray-300 hover:text-white font-['Rajdhani'] uppercase tracking-widest text-sm transition-all"
                    >
                        <span className="relative z-10">Login</span>
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-purple transition-all duration-300 group-hover:w-full shadow-neon-purple" />
                    </button>
                    <button
                        onClick={() => navigate('/auth')}
                        className="relative group px-5 py-2 rounded-lg font-['Rajdhani'] font-bold text-sm uppercase tracking-widest overflow-hidden transition-all duration-300"
                    >
                        {/* Glass background */}
                        <div className="absolute inset-0 bg-white/5 backdrop-blur-md border border-neon-blue/40 group-hover:border-neon-blue transition-all" />
                        {/* Glow intensity effect */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-neon-blue/10 transition-opacity duration-300" />
                        <span className="relative z-10 text-neon-blue group-hover:text-glow-blue transition-all">
                            Sign Up
                        </span>
                    </button>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-6 lg:p-12 relative w-full mb-12 lg:mb-0">

                {/* Text Content */}
                <div className="z-20 flex flex-col items-center text-center md:items-start md:text-left md:w-1/2 w-full pt-10 md:pt-0">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mb-4 inline-flex items-center gap-2 border border-neon-purple/50 bg-neon-purple/10 px-4 py-2 rounded-full font-['Rajdhani'] uppercase tracking-widest text-xs font-bold shadow-[0_0_15px_rgba(176,38,255,0.3)] text-neon-purple"
                    >
                        <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse" />
                        System Online
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold font-['Rajdhani'] mb-6 tracking-wide leading-none text-glow-blue text-white"
                    >
                        Level Up Your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink drop-shadow-lg [text-shadow:_0_0_20px_rgba(176,38,255,0.4)] relative mt-2 inline-block">
                            Knowledge
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-2xl text-gray-300 font-['Inter'] mb-12 tracking-wide font-light max-w-xl [text-shadow:_0_2px_4px_rgba(0,0,0,0.8)]"
                    >
                        Compete. Earn XP. Unlock Achievements.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="w-full md:w-auto"
                    >
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                            }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/auth')}
                            className="w-full md:w-auto relative group bg-transparent border-2 border-neon-blue text-white px-10 py-5 rounded-xl font-bold font-['Rajdhani'] text-2xl uppercase tracking-widest flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_40px_rgba(0,243,255,0.8)] hover:bg-neon-blue/10 transition-all duration-300"
                            aria-label="Get Started"
                            tabIndex={0}
                        >
                            <span className="relative z-10 flex items-center gap-2 group-hover:text-glow-blue transition-all">
                                Get Started
                                <ChevronRight className="w-8 h-8 group-hover:translate-x-2 transition-transform duration-300" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                    </motion.div>
                </div>

                {/* Interactive Quiz Preview Card */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    className="md:flex md:w-1/2 items-center justify-center relative mt-16 md:mt-0 w-full z-30"
                >
                    <HeroInteractive />
                </motion.div>
            </main>

            {/* Section 1: Why QuizQuest? */}
            <motion.section
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                id="about"
                className="w-full max-w-5xl mx-auto px-6 py-24 text-center relative z-20"
            >
                {/* Glowing Divider */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50 shadow-[0_0_15px_rgba(176,38,255,0.8)]" />

                <h2 className="text-4xl md:text-5xl font-bold font-['Rajdhani'] mb-8 text-glow-purple">
                    Why QuizQuest?
                </h2>
                <p className="text-lg md:text-xl text-gray-300 font-['Inter'] max-w-3xl mx-auto leading-relaxed">
                    QuizQuest is a gamified quiz platform where players earn <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple font-bold">XP</span>, unlock <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink font-bold">achievements</span>, and compete on <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink font-bold">leaderboards</span>, while conductors create and manage engaging quizzes in an immersive futuristic environment.
                </p>
            </motion.section>

            {/* Section 2: Features Grid */}
            <section id="features" className="w-full max-w-6xl mx-auto px-6 py-12 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            title: 'Gamified Experience',
                            icon: Target,
                            color: 'neon-blue',
                            points: ['Earn XP and level up', 'Maintain daily streaks', 'Unlock badges and rewards', 'Compete on global leaderboards']
                        },
                        {
                            title: 'Dual Role System',
                            icon: Gamepad2,
                            color: 'neon-purple',
                            points: ['Separate Participant and Conductor access', 'Role-based dashboards', 'Quiz creation and management', 'Performance tracking']
                        },
                        {
                            title: 'Interactive & Futuristic UI',
                            icon: Layers,
                            color: 'neon-pink',
                            points: ['Neon cyberpunk design', 'Smooth animations and transitions', 'Real-time countdown timer', 'Power-ups for strategic gameplay']
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            whileHover={{ scale: 1.02 }}
                            className={`glass-card p-8 border border-white/5 hover:border-${feature.color} transition-all duration-300 group rounded-2xl relative overflow-hidden ${feature.color === 'neon-purple' ? 'hover:shadow-neon-purple' : feature.color === 'neon-pink' ? 'hover:shadow-neon-pink' : 'hover:shadow-neon-blue'}`}
                            style={{ transition: 'box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease' }}
                        >
                            {/* Hover glow background intercept */}
                            <div className={`absolute inset-0 bg-${feature.color}/0 group-hover:bg-${feature.color}/5 transition-colors duration-300 pointer-events-none`} />

                            <feature.icon className={`w-12 h-12 mb-6 text-${feature.color} drop-shadow-[0_0_8px_currentColor] group-hover:scale-110 transition-transform`} />
                            <h3 className={`text-2xl font-bold font-['Rajdhani'] mb-4 text-glow-${feature.color.replace('neon-', '')}`}>
                                {feature.title}
                            </h3>
                            <ul className="space-y-3 font-['Inter'] text-sm text-gray-300">
                                {feature.points.map((pt, j) => (
                                    <li key={j} className="flex items-start gap-2">
                                        <div className={`w-1.5 h-1.5 rounded-full bg-${feature.color} mt-1.5 shadow-[0_0_5px_currentColor]`} />
                                        <span>{pt}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Section 3: How It Works */}
            <section id="leaderboard" className="w-full max-w-5xl mx-auto px-6 py-24 relative z-20">
                <h2 className="text-4xl font-bold font-['Rajdhani'] text-center mb-20 text-glow-blue">Deployment Sequence</h2>

                <div className="relative flex flex-col md:flex-row justify-between items-start gap-12 md:gap-4">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-white/10" />
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink shadow-[0_0_10px_currentColor] origin-left"
                    />

                    {[
                        { num: '01', title: 'Choose Your Role', desc: 'Select Participant to play or Conductor to create quizzes.', color: 'neon-blue' },
                        { num: '02', title: 'Play or Create', desc: 'Attempt quizzes to earn XP or design your own quizzes.', color: 'neon-purple' },
                        { num: '03', title: 'Compete & Progress', desc: 'Climb the leaderboard and unlock achievements.', color: 'neon-pink' },
                    ].map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.3 }}
                            className="flex flex-col items-center text-center relative w-full md:w-1/3 z-10"
                        >
                            <div className={`w-14 h-14 rounded-full bg-background border-2 border-${step.color} flex items-center justify-center font-['Rajdhani'] font-bold text-xl text-${step.color} mb-6 shadow-[0_0_15px_currentColor]`}>
                                {step.num}
                            </div>
                            <h3 className={`text-xl font-bold font-['Rajdhani'] mb-3 tracking-wide text-glow-${step.color.replace('neon-', '')}`}>{step.title}</h3>
                            <p className="text-gray-400 font-['Inter'] text-sm px-4">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Decorative Bottom Line */}
            <div className="h-1 w-full bg-gradient-to-r from-background via-neon-purple to-background opacity-50 relative z-20" />
        </div>
    );
};

export default LandingPage;
