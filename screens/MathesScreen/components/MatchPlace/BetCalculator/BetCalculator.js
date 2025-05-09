import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Dimensions, Modal, ActivityIndicator } from 'react-native';
import { NumberButton, CalculatorButton } from './CalculatorButton';
import AdaptiveText from '../../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const BetCalculator = ({ match, onCancel, onPlaceBet, selectedTeam = null }) => {
    const { width: screenWidth } = Dimensions.get('window');
    const singleButtonWidthNumber = screenWidth * 0.088;
    const [betAmount, setBetAmount] = useState(10);
    const [internalSelectedTeam, setInternalSelectedTeam] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (selectedTeam) {
            setInternalSelectedTeam(selectedTeam);
        } else {
            setInternalSelectedTeam(null);
        }
    }, [match.id, selectedTeam]);

    const handleNumberPress = number => {
        if (betAmount.length < 7) {
            const newAmount = betAmount + number;
            setBetAmount(newAmount);
        }
    };

    const handleDelete = () => {
        const newAmount = betAmount.slice(0, -1);
        setBetAmount(newAmount);
    };

    const handlePlaceBet = async () => {
        setIsLoading(true);
        try {
            const teamId = internalSelectedTeam;
            await onPlaceBet({
                matchId: match.id,
                teamId: teamId,
                amount: parseInt(betAmount),
            });
        } finally {
            setIsLoading(false);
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
        <View className="rounded-lg">
            <Modal visible={isLoading} transparent={true} animationType="fade">
                <View className="items-center justify-center flex-1 bg-black/50">
                    <View className="p-4 rounded-lg">
                        <ActivityIndicator size="large" color="#FFFFFF" />
                        <AdaptiveText className2="mt-2 text-center text-theme-primary">
                            Placing bet...
                        </AdaptiveText>
                    </View>
                </View>
            </Modal>

            {internalSelectedTeam && (
                <View className="flex-row justify-center mb-2">
                    <AdaptiveText size="sm" className2="text-center text-white">
                        {getSelectedTeamName()} wins
                    </AdaptiveText>
                </View>
            )}

            <View className="flex-row justify-between mb-2 ">
                <View className="flex-row overflow-hidden rounded-lg my-0.5 ml-0.5 mr-1 ">
                    <TouchableOpacity
                        onPress={handleDecrement}
                        className="items-center justify-center bg-gray-100 rounded-l-lg "
                        style={{
                            width: singleButtonWidthNumber * 1.05,
                            height: singleButtonWidthNumber,
                        }}
                    >
                        <AdaptiveText size="lg" className2="text-black">
                            −
                        </AdaptiveText>
                    </TouchableOpacity>

                    <View
                        className="items-center justify-center bg-white"
                        style={{
                            width: singleButtonWidthNumber * 2.2,
                            height: singleButtonWidthNumber,
                        }}
                    >
                        <AdaptiveText size="base" className2="text-black">
                            {betAmount || '10'}
                        </AdaptiveText>
                    </View>

                    <TouchableOpacity
                        onPress={handleIncrement}
                        className="items-center justify-center bg-gray-100 rounded-r-lg "
                        style={{
                            width: singleButtonWidthNumber * 1.1,
                            height: singleButtonWidthNumber,
                        }}
                    >
                        <AdaptiveText size="lg" className2="text-black">
                            +
                        </AdaptiveText>
                    </TouchableOpacity>
                </View>

                <CalculatorButton
                    text="⌫"
                    onPress={handleDelete}
                    width={singleButtonWidthNumber * 2.22}
                    height={singleButtonWidthNumber}
                    className="w-[36%]"
                />
                <CalculatorButton
                    text="Cancel"
                    onPress={onCancel}
                    width={singleButtonWidthNumber * 2.6388}
                    height={singleButtonWidthNumber}
                />
            </View>
            <View className="relative">
                <View className="flex-row flex-wrap justify-between mb-[3px] xs:mb-2">
                    {[1, 2, 3, 4, 5, 6].map(number => (
                        <NumberButton
                            key={number}
                            number={number}
                            onPress={handleNumberPress}
                            width={singleButtonWidthNumber}
                            height={singleButtonWidthNumber}
                        />
                    ))}
                    <View className="w-[29%] h-10" />
                </View>

                <View className="flex-row flex-wrap justify-between">
                    {[7, 8, 9, 0].map(number => (
                        <NumberButton
                            key={number}
                            number={number}
                            onPress={handleNumberPress}
                            width={singleButtonWidthNumber}
                            height={singleButtonWidthNumber}
                        />
                    ))}
                    <CalculatorButton
                        text="00"
                        onPress={() => handleNumberPress('00')}
                        width={singleButtonWidthNumber * 2.2}
                        height={singleButtonWidthNumber}
                    />

                    <View className="w-[29%] h-10" />
                </View>

                <CalculatorButton
                    onPress={handlePlaceBet}
                    isVoteButton={true}
                    height={singleButtonWidthNumber * 2.361}
                    width={singleButtonWidthNumber * 2.61}
                    text="Vote"
                />
            </View>
        </View>
    );
};

BetCalculator.propTypes = {
    match: PropTypes.object.isRequired,
    onCancel: PropTypes.func.isRequired,
    onPlaceBet: PropTypes.func.isRequired,
    selectedTeam: PropTypes.number,
};

export default BetCalculator;
