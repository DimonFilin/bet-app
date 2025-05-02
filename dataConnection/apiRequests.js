import { useAuth } from './AuthContext';
import axios from 'axios';
import { API_URL } from '@env';
import NetInfo from '@react-native-community/netinfo';

export const api = {
    token: null,
    init: (tokenn) => {
        api.token = tokenn;
    },
    get: async (endpoint) => {
        try {
            
            const state = await NetInfo.fetch();
            if (!state.isConnected) {
                throw new Error('No internet connection');
            }

            const response = await fetch(`${API_URL}${endpoint}`, {
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error during GET request:', error);
            throw error;
        }
    },
    post: async (endpoint, data) => {
        try {
            const state = await NetInfo.fetch();
            if (!state.isConnected) {
                throw new Error('No internet connection');
            }

            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            // if (!response.ok) {
            //     throw new Error(`HTTP error! status: ${response.status}`);
            // }

            return await response.json();
        } catch (error) {
            console.error('Error during POST request:', error);
            throw error;
        }
    },
    put: async (endpoint, data) => {
        try {
            const state = await NetInfo.fetch();
            if (!state.isConnected) {
                throw new Error('No internet connection');
            }

            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error during PUT request:', error);
            throw error;
        }
    },
    updateName: async (userId, newName) => {
        try {
            const state = await NetInfo.fetch();
            if (!state.isConnected) {
                throw new Error('No internet connection');
            }

            const response = await fetch(`${API_URL}/user/user/${userId}/change-name`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    "id": userId,
                    "name": newName
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error during name update:', error);
            throw error;
        }
    },
    updateUserData: async (user, updateUser) => {
        try {
            const state = await NetInfo.fetch();
            if (!state.isConnected) {
                throw new Error('No internet connection');
            }

            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: user.email,
                    password: user.password
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            updateUser({ ...data.user, password: user.password });
        } catch (error) {
            console.error('Error during user data update:', error);
            throw error;
        }
    },
};