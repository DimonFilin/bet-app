import { useAuth } from '../context/AuthContext';

export const api = {
    token: null,
    
    init: (tokenn) => {
        api.token = tokenn;
    },

    get: async (endpoint) => {
        try {
            const response = await fetch(`http://192.168.100.14:3000${endpoint}`, {
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    //'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            console.log('Response data:', data);
            return data;
        } catch (error) {
            throw error;
        }
    },

    post: async (endpoint, data) => {
        try {
            const response = await fetch(`http://192.168.100.14:3000${endpoint}`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${api.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });
            return await response.json();
        } catch (error) {
            throw error;
        }
    }
};