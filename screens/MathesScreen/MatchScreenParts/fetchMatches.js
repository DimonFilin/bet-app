import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
import { checkInternetConnection } from '../../../hooks/useNetworkStatus';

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

        // Проверка интернет-соединения перед запросом
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            setMatches([]);
            setHasMore(false);
            return;
        }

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
        if (error.message === 'Network request failed') {
            setError('No internet connection. Please check your connection and try again.');
            return;
        } else {
            console.error('Error fetching matches:', error);
        }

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
