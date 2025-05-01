import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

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
        <Text className={`text-center text-white ${isVoteButton ? ' text-base font-semibold' : 'text-sm'}`}>
            {text}
        </Text>
        {isVoteButton && (
            <Text className="text-xs text-center text-white">win 2gg +   bonus</Text>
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

