import { api } from '../../dataConnection/apiRequests';
export const handleBet = async (betAmount, selectedTeam, user, token, matchId, updateUser, setError, setSuccessBet, setShowModal, match) => {
    const amount = parseFloat(betAmount);
    if (isNaN(amount) || amount <= 0) {
        setError('Please enter a valid amount');
        return;
    }
    
    if (amount > user.money) {
        setError('Insufficient funds');
        return;
    }
    
    if (!selectedTeam) {
        setError('Please select a team');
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
            setError('Failed to create bet');
            return;
        }
        
        const newBalance = user.money - amount;
        updateUser({ money: newBalance });
        
        const teamName = selectedTeam === 1 ? match.teamA : match.teamB;
        setSuccessBet({
            amount: amount,
            team: teamName
        });
        setShowModal(true);
    } catch (error) {
        setError('Failed to place bet');
    }
};