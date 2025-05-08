import React, { useState, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import BlueButton from '../components/BlueButton';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import PropTypes from 'prop-types';

const SignUpForm = ({ 
    formData, 
    setFormData, 
    handleSignup, 
    error, 
    message 
}) => {
    const [value, setValue] = useState('');
    const [, setIsFocused] = useState(false);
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

SignUpForm.propTypes = {
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    handleSignup: PropTypes.func.isRequired,
    error: PropTypes.string,
    message: PropTypes.string,
};

SignUpForm.defaultProps = {
    error: '',
    message: '',
};

export default SignUpForm; 