import AsyncStorage from '@react-native-async-storage/async-storage';
import { handleBet } from '../handleBet';
import { showNotification } from '../../../contexts/NotificationContext';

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
    matches,
    fetchUserBets,
    checkForUser,
    setIsCalculatorOpen,
    setSelectedMatchIndex,
    navigation
) => {
    console.log('Starting handlePlaceBet with data:', { betData, user });

    try {
        if (betData.amount > user.money) {
            console.log('Insufficient funds:', { amount: betData.amount, balance: user.money });
            showNotification({
                title: 'Ошибка',
                message: 'Недостаточно средств',
                type: 'error'
            });
            setTimeout(() => {
                navigation.navigate('AddMoney');
            }, 3000);
            return;
        }
        
        console.log('Placing bet with data:', betData);
        const result = await handleBet(
            betData.amount.toString(),
            betData.teamId,
            user,
            token,
            betData.matchId,
            updateUser,
            (errorMsg) => {
                console.error('Bet error:', errorMsg);
                showNotification({
                    title: 'Ошибка',
                    message: errorMsg,
                    type: 'error'
                });
            },
            (successData) => {
                console.log('Bet success:', successData);
                showNotification({
                    title: 'Успешно!',
                    message: `Ставка на команду ${successData.team} на сумму ${successData.amount}`,
                    type: 'success'
                });
            },
            matches.find(match => match.id === betData.matchId)
        );
        
        console.log('Bet result:', result);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        console.log('Updating user data...');
        await Promise.all([
            fetchUserBets(),
            checkForUser()
        ]);
        
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);

        console.log('Scheduling final update...');
        setTimeout(async () => {
            console.log('Performing final update...');
            await fetchUserBets();
            await checkForUser();
        }, 2000);
        
    } catch (error) {
        console.error('Error in handlePlaceBet:', error);
        showNotification({
            title: 'Ошибка',
            message: 'Произошла ошибка при размещении ставки',
            type: 'error'
        });
    }
}; 