import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, Animated, Dimensions } from 'react-native';
import { differenceInMinutes, differenceInHours } from 'date-fns';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import BetCalculator from './BetCalculator';
import TeamDisplay from './TeamDisplay';

const MatchPlace = ({ match, userBets, onMatchPress, index, isCalculatorOpen, isSelected, onCalculatorClose, totalMatches, onPlaceBet }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const slideAnimation = useRef(new Animated.Value(0)).current;
    const scaleAnimation = useRef(new Animated.Value(0)).current;
    const screenHeight = Dimensions.get('window').height;
    
    // Константы для анимации
    const ANIMATION_DURATION = 600; // Увеличиваем длительность для более плавной анимации
    const SPRING_FRICTION = 5; // Уменьшаем трение для более плавной пружинной анимации
    const SPRING_TENSION = 25; // Уменьшаем натяжение для более плавной пружинной анимации
    const ICONH = 'h-[35px] w-[35px]';

    // Синхронизируем состояние с родительским компонентом
    useEffect(() => {
        if (isSelected && isCalculatorOpen) {
            setIsExpanded(true);
            animateExpand(true);
        } else {
            setIsExpanded(false);
            animateExpand(false);
            // Сбрасываем выбранную команду при закрытии калькулятора
            setSelectedTeam(null);
        }
    }, [isSelected, isCalculatorOpen]);

    const animateExpand = (expand) => {
        // Используем только нативный драйвер для всех анимаций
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
        if (isCalculatorOpen && !isSelected) {
            // Если калькулятор уже открыт на другом матче, не делаем ничего
            return;
        }
        
        // Если калькулятор уже открыт на этом матче, не запускаем анимацию
        if (isSelected && isCalculatorOpen) {
            return;
        }
        
        onMatchPress(match.id, index);
    };

    const handleTeamSelect = (teamId) => {
        // Выбираем команду только если калькулятор открыт
        if (isCalculatorOpen && isSelected) {
            setSelectedTeam(teamId);
        }
    };

    const handlePlaceBet = (betData) => {
        console.log('Placing bet:', betData);
        setIsExpanded(false);
        onCalculatorClose();
        onPlaceBet(betData);
    };

    const handleCancel = () => {
        setIsExpanded(false);
        onCalculatorClose();
    };

    // Форматирование времени до матча
    const renderTimeOrStatus = (match) => {
        const matchDate = new Date(match.date);
        const now = new Date();
        const diffMinutes = differenceInMinutes(matchDate, now);
        const isBefore = diffMinutes <= 0;
    
        let timeText = '';
        if (!isBefore) {
            const hours = Math.floor(diffMinutes / 60);
            const minutes = diffMinutes % 60;
            timeText = `${hours > 0 ? `${hours}h ` : ''}${minutes}m`;
        }
    
        let statusText = '';
        let statusColor = 'text-white';
    
        if (match.status === 'running') {
            statusText = 'Running';
            statusColor = 'text-yellow-100';
        } else if (match.status === 'finished') {
            statusText = 'Finished';
            statusColor = 'text-green-600';
        } else if (match.status === 'canceled') {
            statusText = 'Canceled';
            statusColor = 'text-red-900';
        } else if (match.status === 'not_started') {
           // console.log(diffMinutes);

            statusText = 'Not started';
            statusColor = 'text-white';
        } else {
            console.log("wrong status"+match.status)
            statusText = match.status.replace('_', ' ');
            statusColor = 'text-red-400';
        }
    
        return (
            <View>
                {!isBefore && (
                    <Text className="text-white">{`Starts in: ${timeText}`}</Text>
                )}
                {(isBefore || match.status !== 'not_started') && (
                    <Text className={`mt-1 font-bold ${statusColor}`}>
                        {statusText}
                    </Text>
                )}
            </View>
        );
    };
    

    const hasBetOnMatch = (matchId, teamId) => {
        return userBets?.some(bet => bet.matchId === matchId && bet.teamId === teamId) || false;
    };

    const hasBetOnTeamA = hasBetOnMatch(match.id, match.teamAId);
    const hasBetOnTeamB = hasBetOnMatch(match.id, match.teamBId);

    // Вычисляем дополнительное смещение для матчей в конце списка
    const isLastMatch = index === totalMatches - 1;
    const isSecondLastMatch = index === totalMatches - 2;
    
    // Вычисляем, сколько места нужно для полного отображения калькулятора
    const calculatorHeight = 0; // Высота калькулятора
    const matchHeight = 200; // Примерная высота матча
    const bottomPadding = 0; // Дополнительный отступ снизу
    
    // Для последнего матча нужно больше места, чтобы калькулятор полностью отображался
    const additionalOffset = isLastMatch ? 
        (calculatorHeight + bottomPadding) : 
        (isSecondLastMatch ? calculatorHeight / 2 : 0);

    const translateY = slideAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -additionalOffset]
    });

    // Анимация для калькулятора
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
    return (
        <Animated.View style={{ transform: [{ translateY }] }}>
            <TouchableOpacity
                onPress={handlePress}
                className="mb-3"
            >
                <View
                    className={`p-4 mb-4 rounded-lg ${match.status === 'running'
                            ? 'border-yellow-100 border-2':
                            match.status === 'finished'
                            ? 'border-green-900 border-2'
                            : match.status !== 'not_started'
                                ? 'border-red-400 border-2'
                                : 'border-gray-600 border'
                        }`}
                >
                    {/* Название матча */}
                    <View className="items-center mb-3">
                        <Text className="text-sm text-center text-theme-subtle">
                            {match.name || `${match.teamA} vs ${match.teamB}`}
                        </Text>
                    </View>

                    {/* Команды */}
                    <View className="flex-row items-center justify-between mb-3">
                        {/* Команда A */}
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

                        {/* VS */}
                        <View className="mx-2">
                            <Text className="text-xl text-gray-100">VS</Text>
                        </View>

                        {/* Команда B */}
                        <TouchableOpacity 
                            onPress={() => handleTeamSelect(2)}
                            disabled={!isCalculatorOpen || !isSelected}
                        >
                            <TeamDisplay
                                teamId={2}
                                teamName={match.teamB}
                                hasBet={hasBetOnTeamB}
                                isLeft={false}
                                isSelected={selectedTeam === 2}
                                isCalculatorOpen={isCalculatorOpen && isSelected}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Калькулятор ставок */}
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
                                match={match}
                                onCancel={handleCancel}
                                onPlaceBet={handlePlaceBet}
                                selectedTeam={selectedTeam}
                            />
                        )}
                    </Animated.View>

                    {/* Время до матча */}
                    <View className="items-center">
                        <View className="flex-row items-center px-3 py-2 bg-gray-700 rounded-lg">
                            <View className="mt-[5px] mr-1">
                                <Ionicons name="time-outline" size={16} color="white" />
                            </View>
                            {renderTimeOrStatus(match)}
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

export default MatchPlace;