import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const PeriodSelector = ({ selectedPeriod, onSelectPeriod }) => {
    const periods = [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'week', label: 'This Week' }
    ];console.log(screenHeight * 0.018);

    return (
        <View className="flex-row justify-center w-full mt-4 mb-4">
            <View className="flex-row w-[80%] overflow-hidden bg-black border border-blue-500 rounded-full">
                {periods.map((period) => (
                    <TouchableOpacity
                        key={period.id}
                        onPress={() => onSelectPeriod(period.id)}
                        className={`flex-1 items-center justify-center border-blue-500 ${
                            selectedPeriod === period.id
                                ? 'bg-blue-500'
                                : 'bg-black'
                        }`}
                        style={{
                            padding: screenHeight * 0.008,
                        }}
                    >
                        <AdaptiveText 
                            size="sm"
                            className2={`${
                                selectedPeriod === period.id
                                    ? 'text-white font-bold'
                                    : 'text-white'
                            }`}
                        >
                            {period.label}
                        </AdaptiveText>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};

export default PeriodSelector; 