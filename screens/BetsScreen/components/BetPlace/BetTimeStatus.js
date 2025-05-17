import React from 'react';
import { View } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const BetFooter = ({ bet }) => {
    const formatDate = dateString => {
        try {
            const date = new Date(dateString);

            const dateGMT3 = new Date(date.getTime() + 3 * 60 * 60 * 1000);
            const day = dateGMT3.getUTCDate();
            const monthNames = [
                'Jan',
                'Feb',
                'Mar',
                'Apr',
                'May',
                'Jun',
                'Jul',
                'Aug',
                'Sep',
                'Oct',
                'Nov',
                'Dec',
            ];
            const month = monthNames[dateGMT3.getUTCMonth()];
            const hours = dateGMT3.getUTCHours().toString().padStart(2, '0');
            const minutes = dateGMT3.getUTCMinutes().toString().padStart(2, '0');

            return `${day} ${month} ${hours}:${minutes}`;
        } catch (error) {
            return 'Invalid date';
        }
    };

    let timeText = formatDate(bet.match.time);

    const getAmountStyle = () => {
        switch (bet.status) {
            case 'won':
                return 'text-yellow-500';
            case 'lost':
                return 'text-red-500';
            default:
                return 'text-theme-primary';
        }
    };

    const getAmountText = () => {
        switch (bet.status) {
            case 'won':
                return `+ ${bet.sum} gg`;
            case 'lost':
                return `- ${bet.sum} gg`;
            default:
                return `${bet.sum} gg`;
        }
    };

    return (
        <View className="flex-row items-center justify-between px-3 py-2">
            <AdaptiveText size="sm" className2="text-theme-primary">
                {timeText}
            </AdaptiveText>
            <View
                className={`px-1 py-[6px] md:p-2 lg:p-3 border-[1px] border-dashed rounded-full border-theme-subtle/50`}
            >
                <AdaptiveText size="xs" className2={`px-2 ${getAmountStyle()}`}>
                    {getAmountText()}
                </AdaptiveText>
            </View>
        </View>
    );
};

BetFooter.propTypes = {
    bet: PropTypes.shape({
        match: PropTypes.object.isRequired,
        sum: PropTypes.number.isRequired,
        status: PropTypes.string.isRequired,
    }).isRequired,
};

export default BetFooter;
