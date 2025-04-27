import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export const CalculatorButton = ({ 
    text, 
    onPress, 
    className = '', 
    width = 'w-9',
    isVoteButton = false 
}) => (
    <TouchableOpacity
        onPress={onPress}
        className={`${width} h-9 m-0.5 rounded-lg border border-gray-300 items-center justify-center ${className} ${
            isVoteButton ? 'absolute right-0 top-0 w-[96px] h-[87px] m-[2px] rounded-[8px] bg-theme-danger' : ''
        }`}
    >
        <Text className={`text-sm text-center ${isVoteButton ? 'text-white' : 'text-white'}`}>
            {text}
        </Text>
        {isVoteButton && (
            <Text className="text-xs text-center text-white">(win 2x bonus)</Text>
        )}
    </TouchableOpacity>
);

export const NumberButton = ({ number, onPress }) => (
    <View>
        <CalculatorButton 
            text={number.toString()} 
            onPress={() => onPress(number.toString())} 
        />
    </View>
);

export const ControlButton = ({ text, onPress, width = 'w-9' }) => (
    <CalculatorButton 
        text={text} 
        onPress={onPress} 
        width={width}
    />
);

export const VoteButton = ({ onPress }) => (
    <CalculatorButton 
        text="Vote" 
        onPress={onPress}
        isVoteButton={true}
    />
); 