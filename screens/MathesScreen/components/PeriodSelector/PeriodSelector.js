import React from 'react';
import { View, TouchableOpacity, Dimensions } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';
import { useScreenType } from '../../../../hooks/useScreenType';

const PeriodSelector = ({ selectedPeriod, onSelectPeriod }) => {
    const { height: screenHeight } = Dimensions.get('window');
    const { isLargeSquareScreen } = useScreenType();

    const periods = [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'week', label: 'This Week' },
    ];

    return (
        <View
            className={`flex-row justify-center w-full ${
                isLargeSquareScreen ? 'mt-[2%] mb-[3%]' : 'xs:mt-[6%] mb-[5%] xs:mb-[9%]  mt-[1%]'
            }`}
        >
            <View className="flex-row w-[91%] overflow-hidden bg-black border border-theme-secondary rounded-full">
                {periods.map((period, index) => (
                    <TouchableOpacity
                        key={period.id}
                        onPress={() => onSelectPeriod(period.id)}
                        className={`flex-1 items-center justify-center ${
                            selectedPeriod === period.id ? 'bg-theme-secondary' : 'bg-black'
                        } ${
                            index === 0
                                ? 'border-r border-theme-secondary'
                                : index === periods.length - 1
                                  ? 'border-l border-theme-secondary'
                                  : 'border-x border-theme-secondary'
                        }`}
                        style={{
                            padding: screenHeight * 0.008,
                        }}
                    >
                        <AdaptiveText
                            size="sm"
                            className2={`text-white ${
                                isLargeSquareScreen ? 'py-[1.5%]  ' : 'py-[1%] xs:py-[7.4%] '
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
