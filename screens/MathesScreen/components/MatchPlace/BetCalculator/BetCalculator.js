import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Dimensions, Modal, ActivityIndicator } from 'react-native';
import { NumberButton, CalculatorButton } from './CalculatorButton';
import AdaptiveText from '../../../../components/AdaptiveText';
import PropTypes from 'prop-types';
import { useScreenType } from '../../../../../hooks/useScreenType';
const BetCalculator = ({ match, onCancel, onPlaceBet, selectedTeam = null }) => {
    const { isLargeSquareScreen } = useScreenType();
    const { width: screenWidth } = Dimensions.get('window');
    const singleButtonWidthNumber = screenWidth * 0.0833;
    const [betAmount, setBetAmount] = useState('10');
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
        if (betAmount.length > 1) {
            const newAmount = betAmount.slice(0, -1);
            setBetAmount(newAmount);
        }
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
        const newAmount = parseInt(betAmount) + 10;
        setBetAmount(newAmount.toString());
    };

    const handleDecrement = () => {
        const newAmount = Math.max(1, parseInt(betAmount) - 10);
        setBetAmount(newAmount.toString());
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
            <View
                className={`w-full h-[1px] bg-theme-calculatorbutton ${
                    isLargeSquareScreen ? 'mt-[0%]' : 'mt-[0%] xs:mt-[8.2%]'
                }`}
            ></View>

            <View className="px-2">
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
                    <>
                        <View
                            className={`flex-row justify-center ${
                                isLargeSquareScreen ? 'mt-[1%]' : 'mt-[3.2%]'
                            }`}
                        >
                            <AdaptiveText size="sm" className2="text-center text-white">
                                {getSelectedTeamName()} wins
                            </AdaptiveText>
                        </View>
                    </>
                )}

                <View
                    className={`flex-row justify-between mb-2 ${
                        isLargeSquareScreen ? 'mt-[1%]' : 'mt-[3.2%]'
                    }`}
                >
                    <View className="flex-row overflow-hidden rounded-[4px] my-0.5 ml-0.5 mr-1 ">
                        <TouchableOpacity
                            onPress={handleDecrement}
                            className="items-center justify-center bg-gray-100 rounded-l-[4px] "
                            style={{
                                width: singleButtonWidthNumber,
                                height: singleButtonWidthNumber,
                            }}
                        >
                            <View
                                style={{
                                    width: singleButtonWidthNumber * 0.53,
                                    height: 2,
                                    backgroundColor: 'black',
                                }}
                            />
                        </TouchableOpacity>

                        <View
                            className="items-center justify-center bg-white"
                            style={{
                                width: singleButtonWidthNumber * 2.89,
                                height: singleButtonWidthNumber,
                            }}
                        >
                            <AdaptiveText size="lg" className2="text-black">
                                {betAmount}
                            </AdaptiveText>
                        </View>

                        <TouchableOpacity
                            onPress={handleIncrement}
                            className="items-center justify-center bg-gray-100 rounded-r-[4px] "
                            style={{
                                width: singleButtonWidthNumber,
                                height: singleButtonWidthNumber,
                            }}
                        >
                            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                                <View
                                    style={{
                                        width: singleButtonWidthNumber * 0.53,
                                        height: 2,
                                        backgroundColor: 'black',
                                        position: 'absolute',
                                    }}
                                />
                                <View
                                    style={{
                                        width: 2,
                                        height: singleButtonWidthNumber * 0.53,
                                        backgroundColor: 'black',
                                    }}
                                />
                            </View>
                        </TouchableOpacity>
                    </View>

                    <CalculatorButton
                        text="⌫"
                        onPress={handleDelete}
                        width={singleButtonWidthNumber * 2.25}
                        height={singleButtonWidthNumber}
                    />
                    <CalculatorButton
                        text="Cancel"
                        onPress={onCancel}
                        width={singleButtonWidthNumber * 2.6388}
                        height={singleButtonWidthNumber}
                    />
                </View>
                <View className="relative">
                    <View
                        className="flex-row flex-wrap justify-between "
                        style={{ marginBottom: singleButtonWidthNumber * 0.2 }}
                    >
                        {[1, 2, 3, 4, 5, 6].map(number => (
                            <NumberButton
                                key={number}
                                number={number}
                                onPress={handleNumberPress}
                                width={singleButtonWidthNumber}
                                height={singleButtonWidthNumber}
                            />
                        ))}
                        <View className="w-[26.8%]" style={{ height: singleButtonWidthNumber }} />
                    </View>

                    <View className="flex-row flex-wrap justify-between ">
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

                        <View
                            className="w-[27%] mb-1 xs:mb-4"
                            style={{ height: singleButtonWidthNumber }}
                        />
                    </View>

                    <CalculatorButton
                        onPress={handlePlaceBet}
                        isVoteButton={true}
                        height={singleButtonWidthNumber * 2.291}
                        width={singleButtonWidthNumber * 2.6}
                        text="Vote"
                    />
                </View>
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
