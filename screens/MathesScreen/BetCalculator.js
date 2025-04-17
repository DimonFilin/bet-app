import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BetCalculator = ({ match, onCancel, onPlaceBet, selectedTeam }) => {
    const [betAmount, setBetAmount] = useState('');
    const [internalSelectedTeam, setInternalSelectedTeam] = useState(null);

    useEffect(() => {
        if (match.id) {
        }
        
        if (selectedTeam) {
            const team = selectedTeam === match.teamAId ? 1 : 2;
            setInternalSelectedTeam(team);
        } else {
            setInternalSelectedTeam(null);
        }
    }, [match.id, selectedTeam]);

    const handleNumberPress = (number) => {
        if (betAmount.length < 7) { // Ограничиваем длину суммы
            const newAmount = betAmount + number;
            setBetAmount(newAmount);
        }
    };

    const handleDelete = () => {
        const newAmount = betAmount.slice(0, -1);
        setBetAmount(newAmount);
    };

    const handleTeamSelect = (team) => {
        setInternalSelectedTeam(team);
    };
    const handlePlaceBet = () => {
        if (internalSelectedTeam && betAmount) {
            const teamId = internalSelectedTeam;
            
            if (!teamId) {
                console.error('Team ID is undefined for match:', match);
                return;
            }
            
            onPlaceBet({
                matchId: match.id,
                teamId: teamId,
                amount: parseInt(betAmount)
            });
        }
    };

    const renderButton = (text, onPress, className = '') => (
        <TouchableOpacity
            onPress={onPress}
            className={`w-16 h-12 m-1 rounded-lg border border-gray-300 items-center justify-center ${className}`}
        >
            <Text className="text-lg text-white">{text}</Text>
        </TouchableOpacity>
    );

    return (
        <View className="bg-gray-800 rounded-lg">
            {/* Команды */}
            <View className="flex-row justify-between mb-4">
                {/* <TouchableOpacity
                    onPress={() => handleTeamSelect('A')}
                    className={`flex-1 p-3 rounded-lg border mr-2 ${
                        internalSelectedTeam === 'A' ? 'border-blue-400' : 'border-gray-300'
                    }`}
                >
                    <Text className="text-center text-white">{match.teamA}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => handleTeamSelect('B')}
                    className={`flex-1 p-3 rounded-lg border ml-2 ${
                        internalSelectedTeam === 'B' ? 'border-blue-400' : 'border-gray-300'
                    }`}
                >
                    <Text className="text-center text-white">{match.teamB}</Text>
                </TouchableOpacity> */}
            </View>

            {/* Поле ввода суммы */}
            <View className="p-4 mb-4 bg-gray-700 rounded-lg">
                <Text className="text-2xl text-right text-white">
                    {betAmount || '0'}
                </Text>
            </View>

            {/* Калькулятор */}
            <View className="flex-row flex-wrap justify-center">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '00', 0].map((number) => (
                    <View key={number}>
                        {renderButton(number.toString(), () => handleNumberPress(number.toString()))}
                    </View>
                ))}
                {renderButton('⌫', handleDelete)}
                {renderButton('Cancel', onCancel, 'bg-red-500')}
                {renderButton('Bet', handlePlaceBet, 'bg-green-500')}
            </View>
        </View>
    );
};

export default BetCalculator; 