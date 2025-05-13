import { api } from '../../dataConnection/apiRequests';

import { checkInternetConnection } from '../../hooks/useNetworkStatus';

export const sortBetsByMatchTime = bets => {
    return [...bets].sort((a, b) => {
        const timeA = new Date(a.match.time).getTime();
        const timeB = new Date(b.match.time).getTime();
        return timeB - timeA;
    });
};

export const checkForUser = async (user, updateUser) => {
    const hasInternet = await checkInternetConnection();
    if (!hasInternet) {
        return 'No internet';
    }
    try {
        const response = await fetch(`${process.env.API_URL}/auth/login`, {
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
        console.error('Error updating user data:', error);
    }
};

export const seamlessUpdateBets = async (
    token,
    setBets,
    setHasMore,
    setTotalPages,
    page,
    perPage,
    user
) => {
    try {
        api.init(token);
        const response = await api.get(
            `/bet/betByUserId/${user.id}?page=${page}&perPage=${perPage}&filter={}`
        );
        const sortedBets = sortBetsByMatchTime(response.data);
        setBets(sortedBets);
        setTotalPages(response.totalPages);
        setHasMore(response.totalPages > page);
    } catch (error) {
        console.error('Error updating bets data:', error);
    }
};
