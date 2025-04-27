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
    console.log('Starting handlePlaceBet with data:', { betData, user });

    try {
        if (betData.amount > user.money) {
            console.log('Insufficient funds:', { amount: betData.amount, balance: user.money });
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
                    title: 'Error',
                    message: errorMsg,
                    type: 'error'
                });
            },
            (successData) => {
                console.log('Bet success:', successData);
                showNotification({
                    ...successData,
                    type: 'success'
                });
            },
            matches.find(match => match.id === betData.matchId)
        );
        
        console.log('Bet result:', result);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        console.log('Updating user data...');
        await Promise.all([
            fetchUserBets(user, token, setUserBets),
            checkForUser(user, updateUser)
        ]);
        
        setIsCalculatorOpen(false);
        setSelectedMatchIndex(null);

        console.log('Scheduling final update...');
        setTimeout(async () => {
            console.log('Performing final update...');
            await fetchUserBets(user, token, setUserBets);
            await checkForUser(user, updateUser);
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