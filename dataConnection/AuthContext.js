import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropTypes from 'prop-types';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    const login = async (userData, accessToken) => {
        try {
            await AsyncStorage.setItem('user', JSON.stringify(userData));
            await AsyncStorage.setItem('token', accessToken);
            setUser(userData);
            setToken(accessToken);

            const storedUser = await AsyncStorage.getItem('user');
            const storedToken = await AsyncStorage.getItem('token');

            if (!storedUser || !storedToken) {
                throw new Error('Failed to save authentication data');
            }
        } catch (error) {
            console.error('Error saving auth data:', error);
            throw error;
        }
    };
    const logout = async () => {
        try {
            await AsyncStorage.clear();
            setUser(null);
            setToken(null);
        } catch (error) {
            console.error('Error removing auth data:', error);
        }
    };

    const loadStoredData = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            const storedToken = await AsyncStorage.getItem('token');
            if (storedUser && storedToken) {
                setUser(JSON.parse(storedUser));
                setToken(storedToken);
            }
        } catch (error) {
            console.error('Error loading auth data:', error);
        }
    };

    useEffect(() => {
        loadStoredData();
    }, []);

    const updateUser = async newUserData => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            const prevUser = storedUser ? JSON.parse(storedUser) : {};
            const updatedUser = { ...prevUser, ...newUserData };

            await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
        } catch (error) {
            console.error('Error updating user data:', error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                updateUser,
                loadStoredData,
                isAuthenticated: !!token,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired,
};

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
