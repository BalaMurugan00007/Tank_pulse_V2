import { create } from 'zustand';
import { getDBConnection, saveUserToDB, getUserFromDB, createTables, clearUsers } from '../utils/db';

interface User {
    email: string;
    firstName: string;
    lastName: string;
    photoUrl?: string; // For Google Auth
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (user: User) => Promise<void>;
    logout: () => Promise<void>;
    initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true,

    initializeAuth: async () => {
        try {
            const db = await getDBConnection();
            await createTables(db);
            // For simplicity in this demo, we might not auto-login unless we stored a token.
            // But we can check if there's a "current user" in the DB.
            // Let's assume the DB stores the *last logged in* user.
            // In a real app, you'd check AsyncStorage for a token.
        } catch (e) {
            console.error('Failed to init DB', e);
        } finally {
            set({ isLoading: false });
        }
    },

    login: async (user: User) => {
        try {
            const db = await getDBConnection();
            await saveUserToDB(db, user);
            set({ user, isAuthenticated: true });
        } catch (e) {
            console.error('Login error', e);
        }
    },

    logout: async () => {
        try {
            const db = await getDBConnection();
            await clearUsers(db); // Clear local session
            set({ user: null, isAuthenticated: false });
        } catch (e) {
            console.error('Logout error', e);
        }
    },
}));
