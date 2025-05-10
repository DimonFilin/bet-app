import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
export const fetchMatches = async (
    pageNum,
    shouldRefresh,
    selectedGame,
    selectedPeriod,
    token,
    setMatches,
    setHasMore,
    setPage,
    setIsLoading,
    setIsLoadingMore,
    setIsRefreshing,
    setError,
    logout,
    navigation
) => {
    try {
        if (pageNum === 1) {
            setIsLoading(true);
        } else {
            setIsLoadingMore(true);
        }

        setError(null);
        api.init(token);

        const dateRange = getDateRange(selectedPeriod);
        const response = await api.get(
            `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=${pageNum}&perPage=20&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );
        let filteredMatches = sortMatches(response.data, selectedPeriod);

        if (shouldRefresh || pageNum === 1) {
            setMatches(filteredMatches);
        } else {
            setMatches(prevMatches => [...prevMatches, ...filteredMatches]);
        }

        setHasMore(filteredMatches.length === 10);
        setPage(pageNum);
    } catch (error) {
        console.error('Error fetching matches:', error);

        if (error.status === 401 || error.status === 403) {
            logout();
            navigation.replace('Login');
            return;
        }

        setError('Failed to load matches. Please try again.');
    } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
        setIsRefreshing(false);
    }
};
