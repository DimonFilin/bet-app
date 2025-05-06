import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import AdaptiveText from '../../../../components/AdaptiveText';

export const CalculatorButton = ({ 
    text, 
    onPress, 
    className = '', 
    width ,
    height,
    isVoteButton = false 
}) => (
    <TouchableOpacity
        onPress={onPress}
        style={{ width: width, height: height }}
        className={`m-0.5 rounded-lg border border-gray-300 items-center justify-center ${className} ${
            isVoteButton ? 'absolute right-0 top-0 m-[2px] rounded-[8px] bg-theme-danger' : ''
        }`}
    >
        <AdaptiveText size={isVoteButton ? ' base' : 'sm'} className2={`text-center text-white ${isVoteButton ? 'font-semibold' : ''}`}>
            {text}
        </AdaptiveText>
        {isVoteButton && (
            <AdaptiveText size="xs" className2="text-center text-white">win 2gg +   bonus</AdaptiveText>
        )}
    </TouchableOpacity>
);

export const NumberButton = ({ number, onPress, width, height }) => (
    <View>
        <CalculatorButton 
            text={number.toString()} 
            onPress={() => onPress(number.toString())} 
            width={width}
            height={height}
        />
    </View>
);

