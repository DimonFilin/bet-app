import PropTypes from 'prop-types';

export const MemoizedMatchPlacePropTypes = {
    match: PropTypes.object.isRequired,
    userBets: PropTypes.array.isRequired,
    onMatchPress: PropTypes.func.isRequired,
    index: PropTypes.number.isRequired,
    isCalculatorOpen: PropTypes.bool.isRequired,
    isSelected: PropTypes.bool.isRequired,
    onCalculatorClose: PropTypes.func.isRequired,
    totalMatches: PropTypes.number.isRequired,
    onPlaceBet: PropTypes.func.isRequired,
    shouldReset: PropTypes.bool.isRequired
};

export const MatchListPropTypes = {
    matches: PropTypes.array.isRequired,
    userBets: PropTypes.array.isRequired,
    isCalculatorOpen: PropTypes.bool.isRequired,
    selectedMatchIndex: PropTypes.number.isRequired,    
    setIsCalculatorOpen: PropTypes.func.isRequired,
    setSelectedMatchIndex: PropTypes.func.isRequired,
    flatListRef: PropTypes.object.isRequired,
    isLoadingMore: PropTypes.bool.isRequired,
    hasMore: PropTypes.bool.isRequired,
    page: PropTypes.number.isRequired,
    fetchMatches: PropTypes.func.isRequired,
    setPage: PropTypes.func.isRequired,
    isRefreshing: PropTypes.bool.isRequired,
    setIsRefreshing: PropTypes.func.isRequired,
    seamlessUpdateMatches: PropTypes.func.isRequired,
    selectedGame: PropTypes.string.isRequired,
    selectedPeriod: PropTypes.string.isRequired,
    token: PropTypes.string.isRequired,
    setMatches: PropTypes.func.isRequired,
    setHasMore: PropTypes.func.isRequired,
    user: PropTypes.object.isRequired,
    updateUser: PropTypes.func.isRequired,
    navigation: PropTypes.object.isRequired,
    setUserBets: PropTypes.func.isRequired,
}; 