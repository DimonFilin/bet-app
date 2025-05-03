import React, { useRef } from 'react';
import { View, Text, Animated, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AdaptiveText from './AdaptiveText';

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
}) => {
    const inputRef = useRef(null);
    
    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -8],
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
    });

    const handleLabelPress = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <View className="w-[80%] mb-4 ">
            <View className={`px-0 py-0 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-full bg-black/10`}>
                <Pressable onPress={handleLabelPress}>
                    <Animated.Text
                        style={{
                            position: 'absolute',
                            left: 20,
                            top: labelTop,
                            fontSize: labelFontSize,
                            color: error ? 'red' : 'white',
                            backgroundColor: placeholder ? '#03162b' : 'transparent',
                            paddingHorizontal: 4,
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
                        className="h-[60px] bg-black/10 rounded-[50px] px-4 text-[16px] text-white flex-1"
                    />
                    {secureTextEntry && (
                        <Pressable 
                            onPress={() => setShowPassword && setShowPassword(!showPassword)}
                            className="absolute z-10 right-4"
                        >
                            <Ionicons 
                                name={showPassword ? "eye-off" : "eye"} 
                                size={24} 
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
