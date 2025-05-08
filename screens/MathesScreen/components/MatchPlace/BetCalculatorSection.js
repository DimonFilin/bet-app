import React, { useEffect } from 'react';
import { Animated } from 'react-native';
import BetCalculator from './BetCalculator/BetCalculator';
import PropTypes from 'prop-types';

const BetCalculatorSection = ({ 
    isExpanded, 
    match, 
    selectedTeam, 
    onCancel, 
    onPlaceBet,
    calculatorOpacity,
    calculatorTranslateY,
    calculatorScale,
    shouldReset
}) => {
    useEffect(() => {
        if (shouldReset && isExpanded) {
            onCancel();
        }
    }, [shouldReset, isExpanded, onCancel]);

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

BetCalculatorSection.propTypes = {
    isExpanded: PropTypes.bool.isRequired,
    match: PropTypes.object.isRequired,
    selectedTeam: PropTypes.number,
    onCancel: PropTypes.func.isRequired,
    onPlaceBet: PropTypes.func.isRequired,
    calculatorOpacity: PropTypes.number.isRequired,
    calculatorTranslateY: PropTypes.number.isRequired,
    calculatorScale: PropTypes.number.isRequired,
    shouldReset: PropTypes.bool,
};

BetCalculatorSection.defaultProps = {
    shouldReset: false,
    selectedTeam: null,
};

export default BetCalculatorSection;