import React from 'react';
import { View, Text } from 'react-native';
import { format } from 'date-fns';

const BetFooter = ({ bet }) => {
    const formatDate = (dateString) => {
        try {
            const date = new Date(dateString);
            
            const dateGMT3 = new Date(date.getTime() + 3 * 60 * 60 * 1000);
            const day = dateGMT3.getUTCDate();
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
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
                return 'text-green-500';
        }
    };

    const getAmountText = () => {
        switch (bet.status) {
            case 'won':
                return `+${bet.sum}gg`;
            case 'lost':
                return `-${bet.sum}gg`;
            default:
                return `${bet.sum}gg`;
        }
    };


    return (
        <View className="flex-row items-center justify-between px-3 py-2">
            <Text className="text-sm text-theme-primary md:text-base lg:text-lg xl:text-xl">{timeText}</Text>
            <View className={`p-1 md:p-2 lg:p-3 border-2 border-dashed rounded-full border-theme-subtle`}>
                <Text className={`text-[10px] md:text-xs lg:text-sm xl:text-base px-2 ${getAmountStyle()}`}>{getAmountText()}</Text>
            </View>
        </View>
    );
};

export default BetFooter; 