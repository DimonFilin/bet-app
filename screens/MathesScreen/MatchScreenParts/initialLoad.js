import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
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
        console.log("Starting initialLoad function");
        setIsInitialLoading(true);
        setError(null);

        if (!token) {
            throw new Error('No token provided');
        }

        api.init(token);

        console.log("Fetching games...");
        const gamesResponse = await api.get('/match/active-sport-types');
        if (!Array.isArray(gamesResponse)) {
            throw new Error('Invalid games response');
        }
        console.log("Games fetched successfully:", gamesResponse.length);
        setGames(gamesResponse);

        if (user && user.id) {
            console.log("Fetching user bets...");
            const betsResponse = await api.get(`/bet/betByUserId/${user.id}`);

            if (betsResponse && Array.isArray(betsResponse)) {
                setUserBets(betsResponse);
            } else if (betsResponse && betsResponse.data && Array.isArray(betsResponse.data)) {
                setUserBets(betsResponse.data);
            } else {
                setUserBets([]);
            }
            console.log("User bets fetched successfully");
        }

        const dateRange = getDateRange(selectedPeriod);
        console.log("Fetching matches...");
        const matchesResponse = await api.get(
            `/match/matches/${gamesResponse[0] ? `${gamesResponse[0]}` : ''}?page=1&perPage=20&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );

        const sortedMatches = sortMatches(matchesResponse.data);
        setMatches(sortedMatches);
        setSelectedGame(gamesResponse[0]);
        console.log("Matches fetched successfully");

        console.log("Preloading game images...");
        await preloadGameImages(gamesResponse, setGameImagesCache);
        console.log("Game images preloaded successfully");

    } catch (error) {
        console.error('Error during initial load:', error);
        setError('Failed to load initial data. Please try again.');
        throw error;
    } finally {
        console.log("Finishing initialLoad function");
        setIsInitialLoading(false);
        setIsLoading(false);
    }
}; 