import { api } from '../../dataConnection/apiRequests';
export const handleBet = async (betAmount, selectedTeam, user, token, matchId, updateUser, setShowModalError, showModalSuccess, match) => {
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount <= 0) {
        setShowModalError('Please enter a valid amount');
        return;
    }
   
    
    if (!selectedTeam) {
        setShowModalError('Please select a team');
        return;
    }

    try {
        await api.init(token);
        const response = await api.post(`/bet/createbet`, {
            team: selectedTeam,
            userId: user.id,
            matchId: matchId,
            sum: amount
        });
        
        if (!response || response.error) {
            setShowModalError('Failed to create bet');
            return;
        }
        
        const newBalance = user.money - amount;
        updateUser({ money: newBalance });
        
        const teamName = selectedTeam === 1 ? match.teamA : match.teamB;
        showModalSuccess({
            title: 'Bet successful!',
            message: `You bet ${amount} on ${teamName}`,
            type: 'success'
        });
    } catch (error) {
        console.log(error);
        setShowModalError('Failed to place bet');
    }
};