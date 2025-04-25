import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const PeriodSelector = ({ selectedPeriod, onSelectPeriod }) => {
    const periods = [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'week', label: 'This Week' }
    ];

    return (
        <View className="flex-row justify-center mb-4">
            <View className="flex-row m-auto overflow-hidden bg-black border border-blue-500 rounded-full">
                {periods.map((period) => (
                    <TouchableOpacity
                        key={period.id}
                        onPress={() => onSelectPeriod(period.id)}
                        className={`px-5 py-2 border-blue-500 ${
                            selectedPeriod === period.id
                                ? 'bg-blue-500'
                                : 'bg-black'
                        }`}
                    >
                        <Text className={`text-sm ${
                            selectedPeriod === period.id
                                ? 'text-white font-bold'
                                : 'text-white'
                        }`}>
                            {period.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

export default PeriodSelector; 