import React, { useState, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import BlueButton from '../components/BlueButton';
import { validateForm } from './authSignUp3Functions';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import { handleFocus, handleBlur } from '../SignUpScreen1/handlers';

const SignUpForm = ({ 
    formData, 
    setFormData, 
    handleSignup, 
    error, 
    message 
}) => {
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your name');
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText("Name");
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!value) {
            setPlaceholderText("Your Name");
            Animated.timing(labelAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }).start();
        }
        setIsFocused(false);
    };

    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full">
                <AnimatedTextInput
                    value={value}
                    onChangeText={(text) => {
                        setValue(text);
                        setFormData({ ...formData, name: text });
                    }}
                    placeholder={placeholderText}
                    error={error}
                    labelAnim={labelAnim}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                />
                <BlueButton
                    text="Create account"
                    onPress={handleSignup}
                    classname='w-[80%]'
                />
            </View>
            <View className='items-center'>
                <Text className="text-sm text-center mb-8 text-theme-primary w-[80%]">{message}</Text>
            </View>
        </View>
    );
};

export default SignUpForm; 