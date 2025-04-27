import React from 'react';
import { Animated } from 'react-native';
import BetCalculator from './BetCalculator/BetCalculator';

const BetCalculatorSection = ({ 
    isExpanded, 
    match, 
    selectedTeam, 
    onCancel, 
    onPlaceBet,
    calculatorOpacity,
    calculatorTranslateY,
    calculatorScale
}) => {
    return (
        <Animated.View
            style={{
                opacity: calculatorOpacity,
                marginBottom: 3,
                transform: [
                    { translateY: calculatorTranslateY },
                    { scale: calculatorScale }
                ],
                overflow: 'hidden',
                display: isExpanded ? 'flex' : 'none'
            }}
        >
            {isExpanded && (
                <BetCalculator
                    match={{
                        ...match,
                        teamA_id: 1,
                        teamB_id: 2,
                        teamA: match.teamA,
                        teamB: match.teamB
                    }}
                    onCancel={onCancel}
                    onPlaceBet={onPlaceBet}
                    selectedTeam={selectedTeam}
                />
            )}
        </Animated.View>
    );
};

export default BetCalculatorSection;