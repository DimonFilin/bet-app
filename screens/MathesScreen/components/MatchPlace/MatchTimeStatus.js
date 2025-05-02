import React from 'react';
import { View, Text } from 'react-native';
import { differenceInMinutes } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';

const MatchTimeStatus = ({ match }) => {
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
        statusText = 'Not started';
        statusColor = 'text-white';
    } else {
        statusText = match.status.replace('_', ' ');
        statusColor = 'text-red-400';
    }

    return (
        <View className="items-center">
            <View className="flex-row items-center px-3 py-2 rounded-t-lg md:px-6 md:py-4 bg-theme-base">
                <View className="mt-[5px] mr-1 sm:mt-[10px] sm:mr-2">
                    <Ionicons name="time-outline" size={16} color="white" />
                </View>
                <View className="text-base sm:text-lg">
                    {!isBefore && (
                        <Text className="text-white">{`Starts in: ${timeText}`}</Text>
                    )}
                    {(isBefore || match.status !== 'not_started') && (
                        <Text className={`mt-1 font-bold ${statusColor}`}>
                            {statusText}
                        </Text>
                    )}
                </View>
            </View>
        </View>
    );
};

export default MatchTimeStatus; 