import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { differenceInMinutes, differenceInHours } from 'date-fns';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

const MatchPlace = ({ match, userBets, onMatchPress }) => {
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
    


    // Проверка, есть ли ставка на матч
    const hasBetOnMatch = (matchId, teamId) => {
        return userBets?.some(bet => bet.matchId === matchId && bet.teamId === teamId) || false;
    };

    const hasBetOnTeamA = hasBetOnMatch(match.id, match.teamAId);
    const hasBetOnTeamB = hasBetOnMatch(match.id, match.teamBId);
    const iconH = '35px';
    return (
        <TouchableOpacity
            onPress={() => onMatchPress(match.id)}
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
                    <View className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${hasBetOnTeamA ? 'border-2 border-blue-500' : 'border border-gray-600'}`}>
                        <Text className="text-[12px] text-theme-primary max-w-[80px] text-center">{match.teamA}</Text>
                        <View className="items-center ml-2">
                            <Image
                                source={require('../../assets/games/swords.png')}
                                className={`w-[${iconH}] h-[${iconH}]`}
                                resizeMode="contain"
                            />
                        </View>
                    </View>

                    {/* VS */}
                    <View className="mx-2">
                        <Text className="text-xl text-gray-100">VS</Text>
                    </View>

                    {/* Команда B */}
                    <View className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${hasBetOnTeamB ? 'border-2 border-blue-500' : 'border border-gray-600'}`}>
                        <Image
                            source={require('../../assets/games/swords.png')}
                            className={`w-[${iconH}] h-[${iconH}] mb-1`}
                            resizeMode="contain"
                        />
                        <Text className="ml-2 text-[12px] text-theme-primary max-w-[90px] text-center">{match.teamB}</Text>
                    </View>
                </View>

                {/* Время до матча */}
                <View className="items-center">
                    <View className="flex-row items-center px-3 py-2 bg-gray-700 rounded-lg">
                        <View className="mt-[5px] mr-1">
                            <Ionicons name="time-outline" size={16} color="white" />
                        </View>
                        {renderTimeOrStatus(match)}
                    </View>
                </View>


            {/* Статус матча
            <View className="flex-row items-center justify-between mt-2">
                <Text className={`text-sm ${match.status === 'waiting' ? 'text-yellow-400' :
                    match.status === 'finished' ? 'text-green-400' :
                        match.status === 'canceled' ? 'text-red-400' : 'text-gray-400'
                    }`}>
                    Status: {match.status}
                </Text>
                {match.winner && (
                    <Text className="text-sm text-green-400">
                        Winner: {match.winner}
                    </Text>
                )}
            </View> */}
        </View>
        </TouchableOpacity >
    );
};

export default MatchPlace;