import React from 'react';
import { View } from 'react-native';
import BlueButton from '../components/BlueButton';
import { handleFocus, handleBlur } from './handlers';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import PropTypes from 'prop-types';
import AdaptiveText from '../components/AdaptiveText';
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
    message = '',
    isLoading,
}) => {
    return (
        <View className="justify-between flex-1 w-full mx-4 bg-red-500">
            <View className="flex items-center w-full">
                <AnimatedTextInput
                    value={value}
                    onChangeText={text => {
                        const lowerCaseText = text.toLowerCase();
                        setValue(text);
                        setFormData({ ...formData, email: lowerCaseText });
                        setError('');
                    }}
                    placeholder={placeholderText}
                    error={error}
                    labelAnim={labelAnim}
                    onFocus={() =>
                        handleFocus(setIsFocused, setPlaceholderText, labelAnim, 'Email')
                    }
                    onBlur={() =>
                        handleBlur(value, setIsFocused, setPlaceholderText, labelAnim, 'Your email')
                    }
                    keyboardType="email-address"
                />
                <BlueButton
                    text="Enter"
                    onPress={handleSignup}
                    disabled={isLoading}
                    classname="w-[80%]"
                />
            </View>
            <View className="mx-auto w-[80%] text-center justify-center items-center">
                <AdaptiveText size="sm" className="mb-1 text-center b-8 text-theme-primary">
                    {message}
                </AdaptiveText>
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
