import { api } from '../../dataConnection/apiRequests';

export const checkForUser = async (user, updateUser) => {
    try {
        const response = await fetch(`${process.env.API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: user.email,
                password: user.password,
            })
        });
        const data = await response.json();
        updateUser({ money: data.user.money });
    } catch (error) {
        console.error('Error updating user data:', error);
    }
};

// export const fetchUserBets = async (user, token, setBets, page = 1, perPage = 10) => {
//     try {
//         api.init(token);
//         const response = await api.get(`/bet/betByUserId/${user.id}?page=${page}&perPage=${perPage}&filter={}`);
//         setBets(response.data);
//     } catch (error) {
//         console.error('Error fetching user bets:', error);
//     }
// };

export const seamlessUpdateBets = async (token, setBets, setHasMore, setTotalPages, page, perPage, user) => {
    try {
        console.log("update");
        api.init(token);
        const response = await api.get(`/bet/betByUserId/${user.id}?page=${page}&perPage=${perPage}&filter={}`);
        console.log(response.data);
        setBets(response.data);
        setTotalPages(response.totalPages);
        setHasMore(response.totalPages > page);
    } catch (error) {
        console.error('Error updating bets data:', error);
    }
}; 