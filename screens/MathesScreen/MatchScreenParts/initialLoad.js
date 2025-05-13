import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
import { checkInternetConnection } from '../../../hooks/useNetworkStatus';

export const initialLoad = async (
    token,
    user,
    setGames,
    setUserBets,
    selectedPeriod,
    setMatches,
    setSelectedGame,
    preloadGameImages,
    setIsInitialLoading,
    setIsLoading,
    setError,
    setGameImagesCache
) => {
    try {
        setIsInitialLoading(true);
        setError(null);

        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setIsInitialLoading(false);
            setIsLoading(false);
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            return;
        }
        if (!token) {
            throw new Error('No token provided');
        }

        api.init(token);

        const gamesResponse = await api.get('/match/active-sport-types');
        if (!Array.isArray(gamesResponse)) {
            throw new Error('Invalid games response');
        }
        setGames(gamesResponse);

        if (user && user.id) {
            const betsResponse = await api.get(`/bet/betByUserId/${user.id}`);

            if (betsResponse && Array.isArray(betsResponse)) {
                setUserBets(betsResponse);
            } else if (betsResponse && betsResponse.data && Array.isArray(betsResponse.data)) {
                setUserBets(betsResponse.data);
            } else {
                setUserBets([]);
            }
        }

        const dateRange = getDateRange(selectedPeriod);
        const matchesResponse = await api.get(
            `/match/matches/${gamesResponse[0] ? `${gamesResponse[0]}` : ''}?page=1&perPage=20&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );

        const sortedMatches = sortMatches(matchesResponse.data, selectedPeriod);
        setMatches(sortedMatches);
        setSelectedGame(gamesResponse[0]);
        await preloadGameImages(gamesResponse, setGameImagesCache);
    } catch (error) {
        console.error('Error during initial load:', error);
        setError('Failed to load initial data. Please try again.');
        throw error;
    } finally {
        setIsInitialLoading(false);
        setIsLoading(false);
    }
};
