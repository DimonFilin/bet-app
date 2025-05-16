import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const PeriodSelector = ({ selectedPeriod, onSelectPeriod }) => {
    const { height: screenHeight } = Dimensions.get('window');

    const periods = [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'week', label: 'This Week' },
    ];

    return (
        <View className="flex-row justify-center w-full mb-2 mt-[6%] ">
            <View className="flex-row w-[91%] overflow-hidden bg-black border border-blue-500 rounded-full">
                {periods.map((period, index) => (
                    <TouchableOpacity
                        key={period.id}
                        onPress={() => onSelectPeriod(period.id)}
                        className={`flex-1 items-center justify-center ${
                            selectedPeriod === period.id ? 'bg-blue-500' : 'bg-black'
                        } ${
                            index === 0
                                ? 'border-r border-blue-500'
                                : index === periods.length - 1
                                  ? 'border-l border-blue-500'
                                  : 'border-x border-blue-500'
                        }`}
                        style={{
                            padding: screenHeight * 0.008,
                        }}
                    >
                        <AdaptiveText
                            size="sm"
                            className2={`py-[7.4%] ${
                                selectedPeriod === period.id ? 'text-white font-bold' : 'text-white'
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
    onSelectPeriod: PropTypes.func.isRequired,
};
export default PeriodSelector;
