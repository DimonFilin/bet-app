import { API_URL } from '@env';
import { api } from '../../../dataConnection/apiRequests';
import { checkInternetConnection } from '../../../hooks/useNetworkStatus';

export const checkForUser = async (user, updateUser) => {
    try {
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            updateUser({ money: '--' });
            return;
        }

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
        updateUser({ money: '--' });
    }
};

export const fetchUserBets = async (user, token, setUserBets) => {
    if (!user || !user.id) {
        return;
    }

    try {
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setUserBets([]);
            return;
        }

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
