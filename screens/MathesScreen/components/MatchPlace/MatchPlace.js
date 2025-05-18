import React, { useState } from 'react';
import { View, TouchableOpacity, Animated, Dimensions } from 'react-native';
import BetCalculatorSection from './BetCalculatorSection';
import MatchTimeStatus from './MatchTimeStatus';
import MatchHeader from './MatchHeader';
import TeamsSection from './TeamsSection';
import { useMatchAnimation } from './useMatchAnimation';
import PropTypes from 'prop-types';

const MatchPlace = ({
    match,
    userBets = [],
    onMatchPress,
    index,
    isCalculatorOpen,
    isSelected,
    onCalculatorClose,
    totalMatches,
    onPlaceBet,
}) => {
    const { height: screenHeight } = Dimensions.get('window');

    const [selectedTeam, setSelectedTeam] = useState(null);
    const { isExpanded, setIsExpanded, getAnimationStyles } = useMatchAnimation(
        isSelected,
        isCalculatorOpen
    );

    const handlePress = () => {
        if (isCalculatorOpen && !isSelected) return;
        if (isSelected && isCalculatorOpen) return;
        onMatchPress(match.id, index);
    };

    const handleTeamSelect = teamId => {
        if (isCalculatorOpen && isSelected) {
            setSelectedTeam(teamId);
        }
    };

    const handlePlaceBet = betData => {
        // setSelectedTeam(null);
        // setIsExpanded(false);
        // onCalculatorClose();
        onPlaceBet(betData);
    };

    const handleCancel = () => {
        setIsExpanded(false);
        onCalculatorClose();
    };

    const hasBetOnMatch = (matchId, teamId) => {
        if (!userBets || !Array.isArray(userBets)) return false;
        return userBets.some(bet => bet.matchId === matchId && bet.team === teamId);
    };

    const hasBetOnTeamA = hasBetOnMatch(match.id, 1);
    const hasBetOnTeamB = hasBetOnMatch(match.id, 2);

    const isLastMatch = index === totalMatches - 1;
    const isSecondLastMatch = index === totalMatches - 2;

    const animationStyles = getAnimationStyles(isLastMatch, isSecondLastMatch);

    return (
        <Animated.View style={{ transform: [{ translateY: animationStyles.translateY }] }}>
            <TouchableOpacity onPress={handlePress} className="mb-3">
                <View
                    className={`py-[5px] xs:py-4 pb-0 mb-3 rounded-lg md:rounded-2xl bg-theme-accent `}
                >
                    <View className="px-2">
                        <MatchHeader
                            match={match}
                            hasBetOnTeamA={hasBetOnTeamA}
                            hasBetOnTeamB={hasBetOnTeamB}
                        />
                        <TeamsSection
                            match={match}
                            hasBetOnTeamA={hasBetOnTeamA}
                            hasBetOnTeamB={hasBetOnTeamB}
                            selectedTeam={selectedTeam}
                            isCalculatorOpen={isCalculatorOpen}
                            isSelected={isSelected}
                            onTeamSelect={handleTeamSelect}
                        />
                    </View>
                    <BetCalculatorSection
                        isExpanded={isExpanded}
                        match={match}
                        selectedTeam={selectedTeam}
                        onCancel={handleCancel}
                        onPlaceBet={handlePlaceBet}
                        calculatorOpacity={animationStyles.calculatorOpacity}
                        calculatorTranslateY={animationStyles.calculatorTranslateY}
                        calculatorScale={animationStyles.calculatorScale}
                        shouldReset={isCalculatorOpen && !isSelected}
                    />
                    <MatchTimeStatus match={match} />
                </View>
            </TouchableOpacity>
            {isCalculatorOpen && isSelected && <View style={{ height: screenHeight * 0.23 }} />}
        </Animated.View>
    );
};

MatchPlace.propTypes = {
    match: PropTypes.object.isRequired,
    userBets: PropTypes.array,
    onMatchPress: PropTypes.func.isRequired,
    index: PropTypes.number.isRequired,
    isCalculatorOpen: PropTypes.bool.isRequired,
    isSelected: PropTypes.bool.isRequired,
    onCalculatorClose: PropTypes.func.isRequired,
    totalMatches: PropTypes.number.isRequired,
    onPlaceBet: PropTypes.func.isRequired,
};

export default MatchPlace;
