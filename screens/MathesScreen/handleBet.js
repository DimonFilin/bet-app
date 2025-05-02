import { api } from '../../dataConnection/apiRequests';
import { showNotification } from '../../contexts/NotificationContext';

export const handleBet = async (betAmount, selectedTeam, user, token, matchId, updateUser, setShowModalError, showModalSuccess, match) => {
    const amount = parseFloat(betAmount);   
    if (!selectedTeam) {
        showNotification({
            title: 'Error',
            message: 'Please select a team',
            type: 'error'
        });
        return { success: false, shouldClose: false };
    }

    if (isNaN(amount) || amount <= 0) {
        showNotification({
            title: 'Error',
            message: 'Please enter a valid amount',
            type: 'error'
        });
        return { success: false, shouldClose: false };
    }
    
    if (amount > user.money) {
        showNotification({
            title: 'Error',
            message: 'Not enough money',
            type: 'error'
        });
        return { success: false, shouldClose: true };
    }

    try {
        await api.init(token);
        const response = await api.post(`/bet/createbet`, {
            team: selectedTeam,
            userId: user.id,
            matchId: matchId,
            sum: amount
        });

        if(response.error === 'Forbidden') {
            showNotification({
                title: 'Error',
                message: 'Failed to place bet on already started match',
                type: 'error'
            });
            return { success: false, shouldClose: true };
        }

        if (!response || response.error) {
            showNotification({
                title: 'Error',
                message: 'Failed to create bet',
                type: 'error'
            });
            return { success: false, shouldClose: true };
        }
        
        const newBalance = user.money - amount;
        updateUser({ money: newBalance });
        
        const teamName = selectedTeam === 1 ? match.teamA : match.teamB;
        showNotification({
            title: 'Success',
            message: 'Bet placed successfully',
            type: 'success'
        });
        return { success: true, shouldClose: true };
    } catch (error) {
        console.error(error);
        showNotification({
            title: 'Error',
            message: 'Failed to place bet',
            type: 'error'
        });
        return { success: false, shouldClose: true };
    }
};