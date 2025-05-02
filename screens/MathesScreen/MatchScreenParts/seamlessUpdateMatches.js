import { api } from '../../../dataConnection/apiRequests';
import { getDateRange } from './getDateRange';
import { sortMatches } from './sortMathces';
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
            `/match/matches/${selectedGame ? `${selectedGame}` : ''}?page=1&perPage=20&filter=%7B%7D&order=asc&sort=time&from=${dateRange.from}&to=${dateRange.to}&upcoming=true`
        );
        const newMatches = sortMatches(response.data);
        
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