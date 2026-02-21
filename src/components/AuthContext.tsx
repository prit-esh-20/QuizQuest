import React, { createContext, useContext, useState, useEffect } from 'react';

type Role = 'participant' | 'conductor';

interface User {
    id: string;
    name: string;
    email: string;
    roles: Role[];
}

interface AuthContextType {
    user: User | null;
    activeRole: Role;
    login: (email: string) => void;
    signup: (name: string, email: string) => void;
    logout: () => void;
    switchRole: (role: Role) => void;
    enableConductor: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem('quizquest_user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [activeRole, setActiveRole] = useState<Role>(() => {
        return (localStorage.getItem('quizquest_active_role') as Role) || 'participant';
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem('quizquest_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('quizquest_user');
        }
    }, [user]);

    useEffect(() => {
        localStorage.setItem('quizquest_active_role', activeRole);
    }, [activeRole]);

    const login = (email: string) => {
        // Simulated login
        // Auto-detect super-users for demo purposes (Pritesh or Admin)
        const isSuperUser = email.toLowerCase().includes('pritesh') || email.toLowerCase().includes('admin');

        setUser({
            id: '1',
            name: isSuperUser ? 'Pritesh Mahajan' : 'Agent Unit',
            email,
            roles: isSuperUser ? ['participant', 'conductor'] : ['participant']
        });
        setActiveRole('participant');
    };

    const signup = (name: string, email: string) => {
        // Simulated signup
        const isSuperUser = name.toLowerCase().includes('pritesh') || email.toLowerCase().includes('admin');

        setUser({
            id: '1',
            name,
            email,
            roles: isSuperUser ? ['participant', 'conductor'] : ['participant']
        });
        setActiveRole('participant');
    };

    const logout = () => {
        setUser(null);
        setActiveRole('participant');
    };

    const switchRole = (role: Role) => {
        if (user?.roles.includes(role)) {
            setActiveRole(role);
        }
    };

    const enableConductor = () => {
        if (user && !user.roles.includes('conductor')) {
            const updatedUser = { ...user, roles: [...user.roles, 'conductor'] as Role[] };
            setUser(updatedUser);
            setActiveRole('conductor');
        }
    };

    return (
        <AuthContext.Provider value={{ user, activeRole, login, signup, logout, switchRole, enableConductor }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
