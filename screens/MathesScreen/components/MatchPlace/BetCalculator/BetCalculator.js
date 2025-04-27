import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NumberButton, ControlButton, VoteButton } from './CalculatorButton';

const BetCalculator = ({ match, onCancel, onPlaceBet, selectedTeam }) => {
    const [betAmount, setBetAmount] = useState('');
    const [internalSelectedTeam, setInternalSelectedTeam] = useState(null);
    useEffect(() => {
        if (match.id) {
        }

        if (selectedTeam) {
            setInternalSelectedTeam(selectedTeam);
        } else {
            setInternalSelectedTeam(null);
        }
    }, [match.id, selectedTeam]);
    const handleNumberPress = (number) => {
        if (betAmount.length < 7) {
            const newAmount = betAmount + number;
            setBetAmount(newAmount);
        }
    };
    const handleDelete = () => {
        const newAmount = betAmount.slice(0, -1);
        setBetAmount(newAmount);
    };
    const handlePlaceBet = () => {
        if (internalSelectedTeam && betAmount) {
            const teamId = internalSelectedTeam;
            if (!teamId) {
                return;
            }
            onPlaceBet({
                matchId: match.id,
                teamId: teamId,
                amount: parseInt(betAmount)
            });
        }
    };
    const handleIncrement = () => {
        if (betAmount) {
            const newAmount = parseInt(betAmount) + 10;
            setBetAmount(newAmount.toString());
        } else {
            setBetAmount('10');
        }
    };
    const handleDecrement = () => {
        if (betAmount) {
            const newAmount = Math.max(0, parseInt(betAmount) - 10);
            setBetAmount(newAmount.toString());
        }
    };

    const getSelectedTeamName = () => {
        if (!internalSelectedTeam) return '';

        if (internalSelectedTeam === 1) {
            return match.teamA;
        } else if (internalSelectedTeam === 2) {
            return match.teamB;
        }
        return '';
    };

    return (
        <View className="rounded-lg ">
            {internalSelectedTeam && (
                <View className="flex-row justify-center mb-2">
                    <Text className="text-sm text-center text-white">
                        {getSelectedTeamName()} wins
                    </Text>
                </View>
            )}

            <View className="flex-row justify-between mb-2 ">
                <View className="flex-row overflow-hidden rounded-lg my-0.5 ml-0.5 ">
                    <TouchableOpacity
                        onPress={handleDecrement}
                        className="items-center justify-center w-[38px] bg-gray-100 rounded-l-lg h-9"
                    >
                        <Text className="text-lg text-black">−</Text>
                    </TouchableOpacity>

                    <View className="items-center justify-center w-20 bg-white h-9">
                        <Text className="text-sm text-black">{betAmount || '0'}</Text>
                    </View>

                    <TouchableOpacity
                        onPress={handleIncrement}
                        className="items-center justify-center bg-gray-100 rounded-r-lg w-[38px] h-9"
                    >
                        <Text className="text-lg text-black">+</Text>
                    </TouchableOpacity>
                </View>

                <ControlButton text="⌫" onPress={handleDelete} width="w-20" />
                <ControlButton text="Cancel" onPress={onCancel} width="w-[95px]" />
            </View>

            <View className="relative">
                <View className="flex-row flex-wrap justify-between mb-2">
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                        <NumberButton key={number} number={number} onPress={handleNumberPress} />
                    ))}
                    <View className='w-[100px] h-10' />
                </View>

                <View className="flex-row flex-wrap justify-start">
                    {[7, 8, 9, 0].map((number) => (
                        <NumberButton key={number} number={number} onPress={handleNumberPress} />
                    ))}
                    <ControlButton text="00" onPress={() => handleNumberPress('00')} width="w-20" />

                    <View style={{ width: 48 * 2 + 4, height: 10, margin: 1 }} />
                </View>

                <VoteButton onPress={handlePlaceBet} />
            </View>
        </View>
    );
}

export default BetCalculator; 