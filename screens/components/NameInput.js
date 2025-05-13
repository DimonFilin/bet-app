import React, { useState, useRef } from 'react';
import { TextInput, Animated, View } from 'react-native';
import PropTypes from 'prop-types';
import AdaptiveText from './AdaptiveText';

const NameInput = ({ value, onChangeText, error, baseValue = 'Your name' }) => {
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState(baseValue);
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText('Name');
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!value) {
            setPlaceholderText('Your name');
            Animated.timing(labelAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }).start();
        }
        setIsFocused(false);
    };

    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -8],
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
    });

    return (
        <View className="flex items-center w-full">
            <View
                className={`px-0 py-0 mb-4 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}
            >
                <Animated.Text
                    style={{
                        position: 'absolute',
                        left: 20,
                        top: labelTop,
                        fontSize: labelFontSize,
                        color: error ? 'red' : 'white',
                        backgroundColor: !placeholderText ? 'transparent' : 'someOtherColor',
                        paddingHorizontal: 4,
                        zIndex: 1,
                    }}
                >
                    {placeholderText}
                </Animated.Text>

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder={isFocused ? '' : ''}
                    placeholderTextColor="gray"
                    style={{
                        height: 60,
                        borderRadius: 50,
                        paddingHorizontal: 20,
                        backgroundColor: 'transparent',
                        color: 'white',
                        fontSize: 16,
                        borderWidth: 0,
                    }}
                    className="text-white"
                />
            </View>
            {error ? (
                <AdaptiveText size="xs" className="mb-2 text-red-500">
                    {error}
                </AdaptiveText>
            ) : null}
        </View>
    );
};

NameInput.propTypes = {
    value: PropTypes.string.isRequired,
    onChangeText: PropTypes.func.isRequired,
    error: PropTypes.string,
    baseValue: PropTypes.string,
};

NameInput.defaultProps = {
    baseValue: 'Your name',
    error: null,
};

export default NameInput;
