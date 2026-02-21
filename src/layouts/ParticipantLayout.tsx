import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Trophy, User } from 'lucide-react';
import { useAuth } from '../components/AuthContext';
import RoleSwitcher from '../components/RoleSwitcher';

const ParticipantLayout = () => {
    const { user, logout } = useAuth();
    const navItems = [
        { name: 'Hub', path: '/participant/dashboard', icon: Home },
        { name: 'Rankings', path: '/participant/leaderboard', icon: Trophy },
        { name: 'Profile', path: '/participant/profile', icon: User },
    ];

    if (!user) return <Navigate to="/auth" />;

    return (
        <div className="flex flex-col md:flex-row min-h-screen">
            {/* Sidebar Navigation */}
            <motion.nav
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-64 glass-card border-r border-neon-blue/20 flex flex-col justify-between p-6 m-4 md:m-6 md:mr-0 z-10"
            >
                <div className="space-y-8">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-neon-blue/20 flex items-center justify-center shadow-neon-blue border border-neon-blue overflow-hidden">
                            <User className="w-6 h-6 text-neon-blue" />
                        </div>
                        <div className="overflow-hidden font-['Rajdhani']">
                            <h1 className="text-xl font-bold text-glow-blue tracking-wider truncate">
                                {user.name}
                            </h1>
                            <p className="text-[10px] text-gray-500 uppercase tracking-tighter truncate">{user.email}</p>
                        </div>
                    </div>

                    <RoleSwitcher />

                    <ul className="space-y-4">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group
                      ${isActive
                                                ? 'bg-neon-blue/10 text-neon-blue shadow-[inset_0_0_10px_rgba(0,243,255,0.2)] border border-neon-blue/50'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'}`
                                        }
                                    >
                                        <Icon className="w-5 h-5 group-hover:text-neon-blue transition-colors" />
                                        <span className="font-['Rajdhani'] text-lg tracking-wide">{item.name}</span>
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="mt-8 pt-8 border-t border-white/10">
                    <div className="flex flex-col gap-2">
                        <span className="text-xs text-gray-400 uppercase tracking-widest">Global Status</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-neon-blue shadow-neon-blue animate-pulse" />
                            <span className="text-sm font-['Rajdhani'] text-neon-blue">Connected</span>
                        </div>
                        <button
                            className="mt-3 text-left text-xs text-red-400 hover:text-red-300 font-['Rajdhani'] uppercase tracking-widest transition-colors"
                            onClick={logout}
                        >
                            Logout System
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Main Content Area */}
            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 p-4 md:p-6 overflow-y-auto no-scrollbar z-10 relative"
            >
                <Outlet />
            </motion.main>
        </div>
    );
};

export default ParticipantLayout;
