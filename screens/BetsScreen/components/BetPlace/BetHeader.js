import React from 'react';
import { View, Text } from 'react-native';

const BetHeader = ({ bet, status }) => {
    return (
        <View className="flex-row items-center justify-between mb-5">
            <View className="flex-row items-center">
                <View className={`p-1 md:p-2 border-2 border-dashed rounded-full  ${status === 'won' ? 'border-theme-win' : status === 'lost' ? 'border-theme-lose' :status === 'canceled' ? 'border-theme-subtle' : 'border-theme-active'}`}>
                    <Text className="text-status">{status === 'won' ? 'Won' : status === 'lost' ? 'Lost' : status === 'canceled' ? 'Canceled' : 'Active'}</Text>
                </View>
            </View>
            <Text className="text-match-title">
                {`${bet.match.sportType}   ${bet.match.name}`}
            </Text>

        </View>
    );
};

export default BetHeader; 