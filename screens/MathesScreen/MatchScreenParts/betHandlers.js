import { handleBet } from '../handleBet';
import { showNotification } from '../../../contexts/NotificationContext';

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
    navigation,
    setUserBets
) => {
    try {
        if (!betData.teamId) {
            showNotification({
                title: 'Error',
                message: 'Please select a team',
                type: 'error'
            });
            return;
        }

        if (!betData.amount || betData.amount <= 0) {
            showNotification({
                title: 'Error',
                message: 'Please enter a valid amount',
                type: 'error'
            });
            return;
        }

        if (betData.amount > user.money) {
            showNotification({
                title: 'Error',
                message: 'Not enough gg',
                type: 'error'
            });
            setTimeout(() => {
                navigation.navigate('AddMoney');
            }, 3000);
            return;
        }
        
        const result = await handleBet(
            betData.amount.toString(),
            betData.teamId,
            user,
            token,
            betData.matchId,
            updateUser,
            (errorMsg) => {
                showNotification({
                    title: 'Error',
                    message: errorMsg,
                    type: 'error'
                });
            },
            (successData) => {
                showNotification({
                    ...successData,
                    type: 'success'
                });
            },
            matches.find(match => match.id === betData.matchId)
        );
        
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (setUserBets && fetchUserBets) {
            await fetchUserBets();
            await checkForUser();
        } else {
            await checkForUser();
        }
        
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);

        setTimeout(async () => {
            await fetchUserBets();
            await checkForUser();
        }, 2000);
        
    } catch (error) {
        console.error('Error in handlePlaceBet:', error);
        showNotification({
            title: 'Error',
            message: 'An error occurred while placing a bet',
            type: 'error'
        });
    }
}; 