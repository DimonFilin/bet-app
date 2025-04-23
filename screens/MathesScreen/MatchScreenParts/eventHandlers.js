import AsyncStorage from '@react-native-async-storage/async-storage';
import { handleBet } from '../handleBet';

export const handleRefresh = async (
    setIsRefreshing,
    setPage,
    seamlessUpdateMatches,
    fetchUserBets,
    selectedGame,
    selectedPeriod
) => {
    setIsRefreshing(true);
    setPage(1);
    
    await seamlessUpdateMatches();
    await fetchUserBets();
    
    setIsRefreshing(false);
};

export const handleLoadMore = (
    isLoadingMore,
    hasMore,
    currentPage,
    fetchMatches,
    setPage
) => {
    if (!isLoadingMore && hasMore) {
        const nextPage = currentPage + 1;
        fetchMatches(nextPage);
        setPage(nextPage);
    }
};

export const handleSort = (matches, sortOrder, setMatches, setSortOrder) => {
    const sorted = [...matches].sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return sortOrder === 'desc' ? dateA - dateB : dateB - dateA;
    });
    setMatches(sorted);
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
};

export const handleGameSelect = (game, setSelectedGame) => {
    setSelectedGame(game);
};

export const handleMatchPress = (
    matchId,
    index,
    isCalculatorOpen,
    selectedMatchIndex,
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    flatListRef
) => {
    if (isCalculatorOpen && selectedMatchIndex !== index) {
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);
        return;
    }

    if (!isCalculatorOpen) {
        setSelectedMatchIndex(index);
        setIsCalculatorOpen(true);
        
        if (flatListRef.current) {
            flatListRef.current.scrollToIndex({
                index,
                animated: true,
                viewPosition: 0
            });
        }
    }
};

export const handleCalculatorClose = (
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    selectedMatchIndex,
    matches
) => {
    setIsCalculatorOpen(false);
    setSelectedMatchIndex(null);
    
    if (selectedMatchIndex !== null && matches[selectedMatchIndex]) {
        const matchId = matches[selectedMatchIndex].id;
        AsyncStorage.removeItem(`bet_calculator_${matchId}`);
    }
};

export const handlePlaceBet = async (
    betData,
    user,
    token,
    updateUser,
    setErrorMessage,
    setShowErrorModal,
    setSuccessBet,
    setShowModal,
    matches,
    fetchUserBets,
    checkForUser,
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    navigation
) => {
    try {
        if (betData.amount > user.money) {
            setErrorMessage('Not enough money');
            setShowErrorModal(true);
            setTimeout(() => {
                setErrorMessage('');
                setShowErrorModal(false);
                navigation.navigate('AddMoney');
            }, 3000);
            return;
        }
        
        await handleBet(
            betData.amount.toString(),
            betData.teamId,
            user,
            token,
            betData.matchId,
            updateUser,
            (errorMsg) => {
                setErrorMessage(errorMsg);
                setShowErrorModal(true);
            },
            setSuccessBet,
            setShowModal,
            matches.find(match => match.id === betData.matchId)
        );
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await Promise.all([
            fetchUserBets(),
            checkForUser()
        ]);
        
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);

        setTimeout(async () => {
            await fetchUserBets();
            await checkForUser();
        }, 2000); 
        

        
    } catch (error) {
        console.error('Error placing bet:', error);
        setErrorMessage('An error occurred while placing bet');
        setShowErrorModal(true);
    }
}; 