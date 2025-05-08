import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const PeriodSelector = ({ selectedPeriod, onSelectPeriod }) => {
    const { height: screenHeight } = Dimensions.get('window');

    const periods = [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'week', label: 'This Week' }
    ];

    return (
        <View className="flex-row justify-center w-full mb-4 sm:mt-2 md:mt-4">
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

PeriodSelector.propTypes = {
    selectedPeriod: PropTypes.string.isRequired,
    onSelectPeriod: PropTypes.func.isRequired
}
export default PeriodSelector; 