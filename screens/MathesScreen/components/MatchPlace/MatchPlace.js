import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Animated, Dimensions } from 'react-native';
import BetCalculator from './BetCalculator';
import TeamDisplay from './TeamDisplay';
import MatchTimeStatus from './MatchTimeStatus';
import MatchHeader from './MatchHeader';

const MatchPlace = ({ match, userBets, onMatchPress, index, isCalculatorOpen, isSelected, onCalculatorClose, totalMatches, onPlaceBet }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const slideAnimation = useRef(new Animated.Value(0)).current;
    const scaleAnimation = useRef(new Animated.Value(0)).current;

    const ANIMATION_DURATION = 600;
    const SPRING_FRICTION = 5;
    const SPRING_TENSION = 25;

    useEffect(() => {
        if (isSelected && isCalculatorOpen) {
            setIsExpanded(true);
            animateExpand(true);
            setSelectedTeam(null);
        } else {
            setIsExpanded(false);
            animateExpand(false);
            setSelectedTeam(null);
        }
    }, [isSelected, isCalculatorOpen]);

    const animateExpand = (expand) => {
        Animated.parallel([
            Animated.timing(expandAnimation, {
                toValue: expand ? 1 : 0,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnimation, {
                toValue: expand ? 1 : 0,
                duration: ANIMATION_DURATION,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnimation, {
                toValue: expand ? 1 : 0,
                friction: SPRING_FRICTION,
                tension: SPRING_TENSION,
                useNativeDriver: true,
            })
        ]).start();
    };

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
        setSelectedTeam(null);
        setIsExpanded(false);
        onCalculatorClose();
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

    const calculatorHeight = 0;
    const matchHeight = 200;
    const bottomPadding = 0;
    const additionalOffset = isLastMatch ?
        (calculatorHeight + bottomPadding) :
        (isSecondLastMatch ? calculatorHeight / 2 : 0);
    const translateY = slideAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -additionalOffset]
    });
    const calculatorTranslateY = expandAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [-50, 0]
    });
    const calculatorScale = scaleAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0.8, 1]
    });
    const calculatorOpacity = expandAnimation.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 0.5, 1]
    });
    const getBorderColor = () => {
        if (match.status === 'running') return 'border-yellow-100 border-2';
        if (match.status === 'finished') return 'border-green-900 border-2';
        if (match.status !== 'not_started') return 'border-red-400 border-2';
        return 'border-gray-600 border';
    };
    return (
        <Animated.View style={{ transform: [{ translateY }] }}>
            <TouchableOpacity onPress={handlePress} className="mb-3">
                <View className={`p-4 pb-0 mb-4 rounded-lg bg-theme-accent ${getBorderColor()}`}>
                    <MatchHeader
                        match={match}
                        hasBetOnTeamA={hasBetOnTeamA}
                        hasBetOnTeamB={hasBetOnTeamB}
                    />

                    <View className="flex-row items-center justify-between mb-3">
                        <TouchableOpacity
                            onPress={() => handleTeamSelect(1)}
                            disabled={!isCalculatorOpen || !isSelected}
                        >
                            <TeamDisplay
                                teamId={match.teamAId}
                                teamName={match.teamA}
                                hasBet={hasBetOnTeamA}
                                isLeft={true}
                                isSelected={selectedTeam === 1}
                                isCalculatorOpen={isCalculatorOpen && isSelected}
                            />
                        </TouchableOpacity>

                        <View className="mx-2">
                            <Text className="text-xl text-gray-100">VS</Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => handleTeamSelect(2)}
                            disabled={!isCalculatorOpen || !isSelected}
                        >
                            <TeamDisplay
                                teamId={match.teamBId}
                                teamName={match.teamB}
                                hasBet={hasBetOnTeamB}
                                isLeft={false}
                                isSelected={selectedTeam === 2}
                                isCalculatorOpen={isCalculatorOpen && isSelected}
                            />
                        </TouchableOpacity>
                    </View>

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
                                onCancel={handleCancel}
                                onPlaceBet={handlePlaceBet}
                                selectedTeam={selectedTeam}
                            />
                        )}
                    </Animated.View>

                    <MatchTimeStatus match={match} />
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

export default MatchPlace;