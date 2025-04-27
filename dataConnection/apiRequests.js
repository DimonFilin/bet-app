import { useAuth } from './AuthContext';
import axios from 'axios';
import { API_URL } from '@env';

export const api = {
    token: null,
    init: (tokenn) => {
        api.token = tokenn;
    },
    get: async (endpoint) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    //'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            return data;
        } catch (error) {
            throw error;
        }
    },
    post: async (endpoint, data) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            return await response.json();
        } catch (error) {
            console.log(`${API_URL}${endpoint}`);
            throw error;
        }
    },

    put: async (endpoint, data) => {
        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            console.log(`${API_URL}${endpoint}`);
            throw error;
        }
    },

    updateName: async (userId, newName) => {
        try {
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

            return await response.json();
        } catch (error) {
            console.log(`${API_URL}/change-name`);
            throw error;
        }
    },

    updateUserData: async (user, updateUser) => {
        try {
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
            const data = await response.json();
            console.log("Data");
            console.log(data);
            updateUser({ ...data.user, password: user.password });
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    },
};