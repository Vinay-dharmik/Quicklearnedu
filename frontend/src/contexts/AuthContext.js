import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, setAuthToken } from '../api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [initialized, setInitialized] = useState(false);

    const login = useCallback((token, userData = null) => {
        setAuthToken(token);
        if (userData) {
            setUser(userData);
        } else {
            // Fetch user data after login
            checkAuth();
        }
    }, []);

    const logout = useCallback(() => {
        setAuthToken(null);
        setUser(null);
    }, []);

    const checkAuth = useCallback(async () => {
        // Prevent multiple simultaneous auth checks
        if (initialized && loading) return;

        try {
            // Check if we have a token first
            const existingToken = localStorage.getItem('token');
            if (!existingToken) {
                setLoading(false);
                setInitialized(true);
                return;
            }

            const response = await api.get('/auth/current_user');
            setUser(response.data);
        } catch (error) {
            console.log('User not authenticated');
            // Clear invalid token
            setAuthToken(null);
            setUser(null);
        } finally {
            setLoading(false);
            setInitialized(true);
        }
    }, [initialized, loading]);

    useEffect(() => {
        let isMounted = true;

        const initializeAuth = async () => {
            // Handle OAuth redirect token
            const urlParams = new URLSearchParams(window.location.search);
            const token = urlParams.get('token');
            
            if (token && isMounted) {
                setAuthToken(token);
                // Remove token from URL
                window.history.replaceState({}, document.title, window.location.pathname);
            }
            
            // Check authentication only if component is still mounted
            if (isMounted) {
                await checkAuth();
            }
        };

        initializeAuth();

        return () => {
            isMounted = false;
        };
    }, []); // Remove checkAuth from dependencies to prevent infinite loop

    const value = {
        user,
        loading,
        login,
        logout,
        checkAuth,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
