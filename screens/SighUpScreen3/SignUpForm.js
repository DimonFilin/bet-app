import React, { useState, useRef } from 'react';
import { View, Animated } from 'react-native';
import BlueButton from '../components/BlueButton';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import PropTypes from 'prop-types';
import AdaptiveText from '../components/AdaptiveText';

const SignUpForm = ({ formData, setFormData, handleSignup, error, message }) => {
    const [value, setValue] = useState('');
    const [, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your name');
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
            setPlaceholderText('Your Name');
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
                    onChangeText={text => {
                        setValue(text);
                        setFormData({ ...formData, name: text });
                    }}
                    placeholder={placeholderText}
                    error={error}
                    labelAnim={labelAnim}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    className2="w-[75%]"
                    marginBottom={0.015}
                />
                <BlueButton text="Create account" onPress={handleSignup} classname="w-[75%]" />
            </View>
            <View className="items-center">
                <AdaptiveText size="sm" className="text-center mb-8 text-theme-primary w-[75%]">
                    {message}
                </AdaptiveText>
            </View>
        </View>
    );
};

SignUpForm.propTypes = {
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    handleSignup: PropTypes.func.isRequired,
    error: PropTypes.string,
    message: PropTypes.string,
};

export default SignUpForm;
