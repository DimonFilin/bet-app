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
        outputRange: [screenHeight * 0.021, screenHeight * -0.009], //[18, -8],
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
    console.log(placeholder ? '#03162b' : '#03162b');
    return (
        <View className={`w-[80%] mb-4 ${className2}`}
            style={{
                width: screenWidth * 0.8,
                marginBottom: screenHeight * 0.023,
            }}
        >
            <View className={`px-0 py-0 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-full bg-black/10`}
                style={{
                    borderRadius: screenWidth * 0.087,
                }}
            >
                <Pressable onPress={handleLabelPress}>
                    <Animated.Text
                        className={`absolute left-[20px] top-labelTop font-base text-base text-${error ? 'red-500' : 'white'} ${placeholder ? 'bg-[#03162b]' : 'bg-transparent'} px-1`}
                        style={{
                            top: labelTop,
                            fontSize: labelFontSize,
                            zIndex: 1,
                        }}
                    >
                        {placeholder}
                    </Animated.Text>
                </Pressable>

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
                        className="bg-black/10 rounded-[50px] px-4 text-[16px] text-white flex-1"
                        style={{
                            height: screenHeight * 0.069,
                            borderRadius: screenWidth * 0.122,
                            paddingHorizontal: screenWidth * 0.039,
                            fontSize: screenWidth * 0.039,
                        }}
                    />
                    {secureTextEntry && (
                        <Pressable
                            onPress={() => setShowPassword && setShowPassword(!showPassword)}
                            className="absolute z-10 right-4"
                            style={{
                                right: screenWidth * 0.039,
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
            </View>
            {error && (
                <AdaptiveText size="xs" className2="mb-2 ml-3 text-red-500">{error}</AdaptiveText>
            )}
        </View>
    );
};
