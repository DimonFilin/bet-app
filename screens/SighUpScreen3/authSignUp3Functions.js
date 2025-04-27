import { API_URL } from '@env';
import { api } from '../../dataConnection/apiRequests.js';

export const validateForm = (formData, setError) => {
    if (!formData.name) {
        setError('Name is required field');
        return false;
    } else if (formData.name.length < 3) {
        setError('Name must be at least 3 characters');
        return false;
    } else if (formData.name.length > 20) {
        setError('Name must be less than 20 characters');
        return false;
    }

    setError('');
    return true;
};

export const checkForUserAndImage = async (email, password, name, id, token, setError, completeRegistration, navigation) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();
        
        if (!response.ok) {
            if (response.status === 401) {
                setError(data.message || 'Wrong email or password');
                return;
            } else {
                setError('Something went wrong');
                return;
            }
        }

        api.init(token);
        
        const response2 = await api.put(`user/user/${id}/change-name`, { id: id, name: name, token: token });
        
        if (response2.status && !response2.ok) {
            if (response2.status === 401) {
                setError(response2.message || 'Wrong email or password');
                return;
            } else {
                setError('Something went wrong');
                return;
            }
        }
        
        await completeRegistration();
        navigation.navigate('Matches');
        
        return data;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}; 