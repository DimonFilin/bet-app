import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
import { checkInternetConnection } from '../../../hooks/useNetworkStatus';

export const seamlessUpdateMatches = async (
    selectedGame,
    selectedPeriod,
    token,
    setMatches,
    setHasMore
) => {
    try {
        if (!selectedGame) return;
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            return 'Error during matches update, please check your internet connection and try again.';
        }

        api.init(token);

        const dateRange = getDateRange(selectedPeriod);
        const response = await api.get(
            `/match/matches/${selectedGame}?page=1&perPage=20&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );
        const newMatches = sortMatches(response.data, selectedPeriod);

        setMatches(prevMatches => {
            const existingMatchesMap = new Map(prevMatches.map(match => [match.id, match]));

            const updatedMatches = newMatches.map(newMatch => {
                const existingMatch = existingMatchesMap.get(newMatch.id);
                if (existingMatch) {
                    const hasChanges =
                        existingMatch.status !== newMatch.status ||
                        existingMatch.score !== newMatch.score ||
                        existingMatch.time !== newMatch.time;

                    if (hasChanges) {
                        return {
                            ...existingMatch,
                            ...newMatch,
                            userData: existingMatch.userData,
                        };
                    }
                    return existingMatch;
                }
                return newMatch;
            });

            const newMatchesIds = new Set(newMatches.map(match => match.id));
            const matchesToKeep = prevMatches.filter(match => !newMatchesIds.has(match.id));

            return [...updatedMatches, ...matchesToKeep];
        });

        setHasMore(newMatches.length === 10);
    } catch (error) {
        console.error('Error during seamless update:', error);
    }
};
