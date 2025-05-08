import { API_URL } from '@env';
import { api } from '../../../dataConnection/apiRequests';

export const checkForUser = async (user, updateUser) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: user.email,
                password: user.password,
            }),
        });
        const data = await response.json();
        updateUser({ money: data.user.money });
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
};

export const fetchUserBets = async (user, token, setUserBets) => {
    if (!user || !user.id) {
        return;
    }

    try {
        api.init(token);

        const response = await api.get(
            `/bet/betByUserId/${user.id}?skipPagination=true&statusFilter=not_started,running`
        );
        if (response && Array.isArray(response)) {
            setUserBets(response);
        } else if (response && response.data && Array.isArray(response.data)) {
            setUserBets(response.data);
        } else {
            console.error('No bets or wrong format', response);
            setUserBets([]);
        }
    } catch (error) {
        console.error('Error in bets:', error);
        setUserBets([]);
    }
};
