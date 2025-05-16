import React from 'react';
import { View, Text } from 'react-native';
import BlueButton from '../components/BlueButton';
import { handleFocus, handleBlur } from './handlers';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import PropTypes from 'prop-types';

export const SignUpForm = ({
    value,
    setValue,
    formData,
    setFormData,
    error = '',
    setError,
    setIsFocused,
    placeholderText,
    setPlaceholderText,
    labelAnim,
    handleSignup,
    isLoading,
}) => {
    return (
        <View className="justify-between flex-1 w-full">
            <View className="flex items-center justify-end w-full ">
                <AnimatedTextInput
                    value={value}
                    onChangeText={text => {
                        const lowerCaseText = text.toLowerCase();
                        setValue(text);
                        setFormData({ ...formData, email: lowerCaseText });
                        setError('');
                    }}
                    placeholder={placeholderText}
                    // error={error}
                    labelAnim={labelAnim}
                    onFocus={() =>
                        handleFocus(setIsFocused, setPlaceholderText, labelAnim, 'Email')
                    }
                    onBlur={() =>
                        handleBlur(value, setIsFocused, setPlaceholderText, labelAnim, 'Your email')
                    }
                    keyboardType="email-address"
                    className2="w-[75%]"
                    marginBottom={0.015}
                />
                <BlueButton
                    text="Enter"
                    onPress={handleSignup}
                    disabled={isLoading}
                    classname="w-[75%]"
                />
            </View>
            <View className="mx-auto w-[75%] text-center justify-center items-center">
                <Text className="mb-10 text-sm text-center b-8 text-theme-primary sm:text-base md:text-2xl">
                    {error}
                </Text>
            </View>
        </View>
    );
};

SignUpForm.propTypes = {
    value: PropTypes.string.isRequired,
    setValue: PropTypes.func.isRequired,
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    error: PropTypes.string,
    setError: PropTypes.func.isRequired,
    setIsFocused: PropTypes.func.isRequired,
    placeholderText: PropTypes.string.isRequired,
    setPlaceholderText: PropTypes.func.isRequired,
    labelAnim: PropTypes.object.isRequired,
    handleSignup: PropTypes.func.isRequired,
    message: PropTypes.string,
    isLoading: PropTypes.bool.isRequired,
};
