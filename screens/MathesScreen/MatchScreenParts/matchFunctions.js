import { format, addDays, startOfWeek, endOfWeek } from 'date-fns';
import { api } from '../../../dataConnection/apiRequests';

export const getDateRange = (period) => {
    const today = new Date();
    const tomorrow = addDays(today, 1);
    const aftertomorrow = addDays(today, 2);

    switch (period) {
        case 'today':
            return {
                from: format(today, 'yyyy-MM-dd'),
                to: format(tomorrow, 'yyyy-MM-dd')
            };
        case 'tomorrow':
            return {
                from: format(tomorrow, 'yyyy-MM-dd'),
                to: format(aftertomorrow, 'yyyy-MM-dd')
            };
        case 'week':
            return {
                from: format(startOfWeek(today), 'yyyy-MM-dd'),
                to: format(endOfWeek(today), 'yyyy-MM-dd')
            };
        default:
            return {
                from: format(yesterday, 'yyyy-MM-dd'),
                to: format(today, 'yyyy-MM-dd')
            };
    }
};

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
            `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=${pageNum}&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );
        let filteredMatches = response.data;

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

export const seamlessUpdateMatches = async (
    selectedGame,
    selectedPeriod,
    token,
    setMatches,
    setHasMore
) => {
    try {
        api.init(token);

        const dateRange = getDateRange(selectedPeriod);
        const response = await api.get(
            `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=1&perPage=10&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );
        const newMatches = response.data;

        setMatches(prevMatches => {
            const existingMatchesMap = new Map();
            prevMatches.forEach(match => {
                existingMatchesMap.set(match.id, match);
            });

            const updatedMatches = newMatches.map(newMatch => {
                const existingMatch = existingMatchesMap.get(newMatch.id);
                if (existingMatch) {
                    return {
                        ...newMatch,
                        userData: existingMatch.userData
                    };
                } else {
                    return newMatch;
                }
            });

            const newMatchesIds = new Set(newMatches.map(match => match.id));
            const matchesToKeep = prevMatches.filter(match => newMatchesIds.has(match.id));

            const finalMatches = [...updatedMatches];
            
            if (newMatches.length > 0) {
                const lastNewMatchId = newMatches[newMatches.length - 1].id;
                const additionalMatches = matchesToKeep.filter(match => {
                    const matchIndex = prevMatches.findIndex(m => m.id === match.id);
                    const lastNewMatchIndex = prevMatches.findIndex(m => m.id === lastNewMatchId);
                    return matchIndex > lastNewMatchIndex;
                });
                
                finalMatches.push(...additionalMatches);
            }

            return finalMatches;
        });

        setHasMore(newMatches.length === 10);
    } catch (error) {
        console.error('Error during seamless update:', error);
    }
}; 