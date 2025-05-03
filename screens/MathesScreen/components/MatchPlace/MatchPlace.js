import React, { useState } from 'react';
import { View, TouchableOpacity, Animated, Dimensions } from 'react-native';
import BetCalculatorSection from './BetCalculatorSection';
import MatchTimeStatus from './MatchTimeStatus';
import MatchHeader from './MatchHeader';
import TeamsSection from './TeamsSection';
import { useMatchAnimation } from './useMatchAnimation';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const MatchPlace = ({ match, userBets, onMatchPress, index, isCalculatorOpen, isSelected, onCalculatorClose, totalMatches, onPlaceBet }) => {
    const [selectedTeam, setSelectedTeam] = useState(null);
    const { isExpanded, setIsExpanded, getAnimationStyles } = useMatchAnimation(isSelected, isCalculatorOpen);

    const handlePress = () => {
        if (isCalculatorOpen && !isSelected) return;
        if (isSelected && isCalculatorOpen) return;
        onMatchPress(match.id, index);
    };

    const handleTeamSelect = (teamId) => {
        if (isCalculatorOpen && isSelected) {
            setSelectedTeam(teamId);
        }
    };

    const handlePlaceBet = (betData) => {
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

    // const getBorderColor = () => {
    //     if (match.status === 'running') return 'border-yellow-100 border-2';
    //     if (match.status === 'finished') return 'border-green-900 border-2';
    //     if (match.status !== 'not_started') return 'border-red-400 border-2';
    //     return 'border-gray-600 border';
    // };

    return (
        <Animated.View style={{ transform: [{ translateY: animationStyles.translateY }] }}>
            <TouchableOpacity onPress={handlePress} className="mb-3">
                <View className={`p-4 pb-0 mb-4 rounded-lg md:rounded-2xl bg-theme-accent border-theme-subtle border`}>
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
            {isCalculatorOpen && isSelected && (
                <View style={{ height: screenHeight * 0.23 }} />
            )}

        </Animated.View>
    );
};

export default MatchPlace;