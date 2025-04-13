import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [isRegistrationComplete, setIsRegistrationComplete] = useState(false);

    const login = async (userData, accessToken) => {
        try {
            console.log("Logging in user:", userData);
            
            // Проверяем, что данные пользователя и токен существуют
            if (!userData || !accessToken) {
                console.error("Missing user data or token");
                return;
            }
            
            // Сохраняем данные в AsyncStorage
            await AsyncStorage.setItem('user', JSON.stringify(userData));
            await AsyncStorage.setItem('token', accessToken);
            
            // Обновляем состояние
            setUser(userData);
            setToken(accessToken);
            
            // Проверяем, завершена ли регистрация
            const isComplete = userData.name && userData.name !== 'none';
            setIsRegistrationComplete(isComplete);
            
            console.log("Login successful, registration complete:", isComplete);
        } catch (error) {
            console.error('Error saving auth data:', error);
        }
    };

    const logout = async () => {
        try {
            console.log("Logging out user");
            await AsyncStorage.removeItem('user');
            await AsyncStorage.removeItem('token');
            setUser(null);
            setToken(null);
            setIsRegistrationComplete(false);
        } catch (error) {
            console.error('Error removing auth data:', error);
        }
    };

    const loadStoredData = async () => {
        try {
            console.log("Loading stored auth data");
            const storedUser = await AsyncStorage.getItem('user');
            const storedToken = await AsyncStorage.getItem('token');
            
            if (storedUser && storedToken) {
                const userData = JSON.parse(storedUser);
                console.log("Loaded user data:", userData);
                
                setUser(userData);
                setToken(storedToken);
                
                // Проверяем, завершена ли регистрация
                const isComplete = userData.name && userData.name !== 'none';
                setIsRegistrationComplete(isComplete);
                
                console.log("Auth data loaded, registration complete:", isComplete);
            } else {
                console.log("No stored auth data found");
            }
        } catch (error) {
            console.error('Error loading auth data:', error);
        }
    };

    useEffect(() => {
        loadStoredData();
    }, []);

    const updateUser = async (newUserData) => {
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
    
    const completeRegistration = async () => {
        try {
            console.log("Completing registration");
            
            // Проверяем, что пользователь существует
            if (!user) {
                console.error("Cannot complete registration: user is null");
                return;
            }
            
            // Обновляем состояние
            setIsRegistrationComplete(true);
            
            // Обновляем данные пользователя
            const updatedUser = { ...user, registrationComplete: true };
            await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            
            console.log("Registration completed successfully");
        } catch (error) {
            console.error('Error completing registration:', error);
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            token,
            login,
            logout,
            updateUser,
            loadStoredData,
            isAuthenticated: !!token,
            isRegistrationComplete,
            completeRegistration
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}