import React from 'react';
import { View } from 'react-native';
import { differenceInMinutes, differenceInSeconds } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';
const MatchTimeStatus = ({ match }) => {
    const matchDate = new Date(match.date);
    const now = new Date();
    const diffMinutes = differenceInMinutes(matchDate, now);
    const diffSeconds = differenceInSeconds(matchDate, now);
    const isBefore = diffMinutes <= 0;

    // let timeText = '';
    // if (!isBefore) {
    //     const hours = Math.floor(diffMinutes / 60);
    //     const minutes = diffMinutes % 60;
    //     timeText = `${hours > 0 ? `${hours}h ` : ''}${minutes}m`;
    // }

    const formatTime = () => {
        if (isBefore) return '';

        if (diffMinutes >= 1) {
            const hours = Math.floor(diffMinutes / 60);
            const minutes = diffMinutes % 60;
            return `${hours > 0 ? `${hours}h ` : ''}${minutes}min`;
        } else {
            return `${diffSeconds}sec`;
        }
    };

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
                <View className="mt-[0px] mr-1 sm:mt-[10px] sm:mr-2">
                    <Ionicons name="time-outline" size={16} color="white" />
                </View>
                <View className="textSize-base sm:textSize-lg">
                    {!isBefore && match.status == 'not_started' ? (
                        <AdaptiveText
                            size="sm"
                            className2="text-theme-primary"
                        >{`${formatTime()}`}</AdaptiveText>
                    ) : (
                        <AdaptiveText size="sm" className2={`mt-1 font-bold ${statusColor}`}>
                            {statusText}
                        </AdaptiveText>
                    )}
                </View>
            </View>
        </View>
    );
};

MatchTimeStatus.propTypes = {
    match: PropTypes.object.isRequired,
};

export default MatchTimeStatus;
