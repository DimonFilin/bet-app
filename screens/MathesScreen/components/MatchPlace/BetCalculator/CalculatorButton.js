import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import AdaptiveText from '../../../../components/AdaptiveText';
import PropTypes from 'prop-types';

export const CalculatorButton = ({ text, onPress, className, width, height, isVoteButton }) => (
    <TouchableOpacity
        onPress={onPress}
        style={{ width: width, height: height }}
        className={`m-0.5 rounded-lg border border-gray-300 items-center justify-center ${className} ${
            isVoteButton ? 'absolute right-0 top-0 m-[2px] rounded-[8px] bg-theme-danger' : ''
        }`}
    >
        <AdaptiveText
            size={isVoteButton ? ' base' : 'sm'}
            className2={`text-center text-white ${isVoteButton ? 'font-semibold' : ''}`}
        >
            {text}
        </AdaptiveText>
        {isVoteButton && (
            <AdaptiveText size="xs" className2="text-center text-white">
                win 2gg + bonus
            </AdaptiveText>
        )}
    </TouchableOpacity>
);

CalculatorButton.propTypes = {
    text: PropTypes.string.isRequired,
    onPress: PropTypes.func.isRequired,
    className: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
    isVoteButton: PropTypes.bool,
};
CalculatorButton.defaultProps = {
    width: 50,
    height: 50,
    isVoteButton: false,
    className: '',
};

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

NumberButton.propTypes = {
    number: PropTypes.number.isRequired,
    onPress: PropTypes.func.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
};
