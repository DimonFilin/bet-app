import React, { useRef } from 'react';
import { View, Animated, TextInput, Pressable, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AdaptiveText from './AdaptiveText';
import PropTypes from 'prop-types';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const screenRatio = screenHeight / screenWidth;

const isLargeSquareScreen = screenRatio < 1.2 && screenWidth > 700;

export const AnimatedTextInput = ({
    value,
    onChangeText,
    placeholder,
    error,
    labelAnim,
    onFocus,
    onBlur,
    keyboardType = 'default',
    secureTextEntry = false,
    autoCapitalize = 'none',
    showPassword = false,
    setShowPassword = () => {},
    className2 = '',
    marginBottom = 0.023,
}) => {
    const inputRef = useRef(null);

    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [
            isLargeSquareScreen ? screenHeight * 0.015 : screenHeight * 0.021,
            isLargeSquareScreen ? screenWidth * 0.029 * -1.2 : screenWidth * 0.029 * -0.8,
        ],
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [screenWidth * 0.039, screenWidth * 0.029], // [16, 12],
    });

    const handlePasswordToggle = () => {
        if (setShowPassword) {
            setShowPassword(!showPassword);
        }
    };
    return (
        <View
            className={`${className2}`}
            style={{
                width: screenWidth * 0.75,
                marginBottom: screenHeight * marginBottom,
            }}
        >
            <View style={{ position: 'relative' }}>
                <View
                    className={`px-0 py-0 border ${error ? 'border-red-500' : 'border-white/30'} w-full bg-black/10`}
                    style={{
                        borderRadius: (screenHeight * 0.069) / 2,
                        overflow: 'hidden',
                    }}
                >
                    <View className="flex-row items-center">
                        <TextInput
                            ref={inputRef}
                            value={value}
                            onChangeText={onChangeText}
                            onFocus={onFocus}
                            onBlur={onBlur}
                            placeholder=""
                            placeholderTextColor="gray"
                            keyboardType={keyboardType}
                            secureTextEntry={secureTextEntry && !showPassword}
                            autoCapitalize={autoCapitalize}
                            className="bg-black/10 px-4 text-[16px] text-white flex-1"
                            style={{
                                marginLeft: screenWidth * 0.022,
                                height: isLargeSquareScreen
                                    ? screenHeight * 0.069 * 1.2
                                    : screenHeight * 0.069,
                                borderRadius: (screenHeight * 0.069) / 2,
                                paddingHorizontal: screenWidth * 0.039,
                                fontSize: screenWidth * 0.039,
                            }}
                        />
                    </View>
                </View>
                <Animated.Text
                    style={{
                        position: 'absolute',
                        left: screenWidth * 0.049,
                        top: labelTop,
                        fontSize: labelFontSize,
                        color: error ? 'red' : 'white',
                        backgroundColor: placeholder ? '#03162b' : 'transparent',
                        paddingHorizontal: screenWidth * 0.01,
                        zIndex: 3,
                    }}
                >
                    {placeholder}
                </Animated.Text>
                {secureTextEntry && (
                    <Pressable
                        onPress={handlePasswordToggle}
                        style={{
                            position: 'absolute',
                            right: screenWidth * 0.039,
                            top: (screenHeight * 0.069) / 2 - screenWidth * 0.029,
                            zIndex: 3,
                        }}
                    >
                        <Ionicons
                            name={showPassword ? 'eye-off' : 'eye'}
                            size={screenWidth * 0.058}
                            color="white"
                        />
                    </Pressable>
                )}
            </View>
            {error && (
                <AdaptiveText size="sm" className2="mb-2 ml-3 text-red-500">
                    {error}
                </AdaptiveText>
            )}
        </View>
    );
};

AnimatedTextInput.propTypes = {
    value: PropTypes.string.isRequired,
    onChangeText: PropTypes.func.isRequired,
    placeholder: PropTypes.string.isRequired,
    error: PropTypes.string,
    labelAnim: PropTypes.object.isRequired,
    onFocus: PropTypes.func.isRequired,
    onBlur: PropTypes.func.isRequired,
    keyboardType: PropTypes.string,
    secureTextEntry: PropTypes.bool,
    autoCapitalize: PropTypes.string,
    showPassword: PropTypes.bool,
    setShowPassword: PropTypes.func,
    className2: PropTypes.string,
    marginBottom: PropTypes.number,
};
