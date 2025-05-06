import React, { useRef } from 'react';
import { View, Animated, TextInput, Pressable, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AdaptiveText from './AdaptiveText';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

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
    showPassword,
    setShowPassword,
    className2,
}) => {
    const inputRef = useRef(null);

    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [screenHeight * 0.021, screenWidth * 0.029 * -0.8], //[18, -8],
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [screenWidth * 0.039, screenWidth * 0.029], // [16, 12],
    });

    const handleLabelPress = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };
    return (
        <View className={`w-[80%] mb-4 ${className2}`}
            style={{
                width: screenWidth * 0.8,
                marginBottom: screenHeight * 0.023,
            }}
        >
            <View style={{ position: 'relative' }}>
                <View className={`px-0 py-0 border ${error ? 'border-red-500' : 'border-white/30'} w-full bg-black/10`}
                    style={{
                        borderRadius: screenHeight * 0.069 / 2,
                        overflow: 'hidden'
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
                                height: screenHeight * 0.069,
                                borderRadius: screenHeight * 0.069 / 2,
                                paddingHorizontal: screenWidth * 0.039,
                                fontSize: screenWidth * 0.039,
                            }}
                        />
                    </View>
                </View>
                <Pressable 
                    onPress={handleLabelPress}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 2,
                    }}
                >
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
                </Pressable>
                {secureTextEntry && (
                    <Pressable
                        onPress={() => setShowPassword && setShowPassword(!showPassword)}
                        style={{
                            position: 'absolute',
                            right: screenWidth * 0.039,
                            top: screenHeight * 0.069 / 2 - screenWidth * 0.029, // центрирование по вертикали
                            zIndex: 3,
                        }}
                    >
                        <Ionicons 
                            name={showPassword ? "eye-off" : "eye"} 
                            size={screenWidth * 0.058}
                            color="white" 
                        />
                    </Pressable>
                )}
            </View>
            {error && (
                <AdaptiveText size="xs" className2="mb-2 ml-3 text-red-500">{error}</AdaptiveText>
            )}
        </View>
    );
};
