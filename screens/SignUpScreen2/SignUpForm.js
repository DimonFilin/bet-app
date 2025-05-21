import React from 'react';
import { View } from 'react-native';
import PropTypes from 'prop-types';
import BlueButton from '../components/BlueButton';
import { handleConfirmFocus, handleConfirmBlur } from './handlers';
import { handleFocus, handleBlur } from '../SignUpScreen1/handlers';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import AdaptiveText from '../components/AdaptiveText';

export const SignUpForm = ({
    value,
    setValue,
    formData,
    setFormData,
    setError,
    setIsFocused,
    setIsConfirmFocused,
    placeholderText,
    setPlaceholderText,
    confirmPlaceholderText,
    setConfirmPlaceholderText,
    labelAnim,
    confirmLabelAnim,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    confirmPassword,
    setConfirmPassword,
    setConfirmPasswordError,
    handleSignup,
    error = '',
    confirmPasswordError = '',
    message = '',
}) => {
    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full">
                <AnimatedTextInput
                    value={value}
                    onChangeText={text => {
                        setValue(text);
                        setFormData({ ...formData, password: text });
                        setError('');
                    }}
                    placeholder={placeholderText}
                    //error={error}
                    labelAnim={labelAnim}
                    onFocus={() =>
                        handleFocus(setIsFocused, setPlaceholderText, labelAnim, 'Password')
                    }
                    onBlur={() =>
                        handleBlur(
                            value,
                            setIsFocused,
                            setPlaceholderText,
                            labelAnim,
                            'Your password'
                        )
                    }
                    secureTextEntry={true}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    marginBottom={0.015}
                />

                <AnimatedTextInput
                    value={confirmPassword}
                    onChangeText={text => {
                        setConfirmPassword(text);
                        setConfirmPasswordError('');
                    }}
                    placeholder={confirmPlaceholderText}
                    //error={confirmPasswordError}
                    labelAnim={confirmLabelAnim}
                    onFocus={() =>
                        handleConfirmFocus(
                            setIsConfirmFocused,
                            setConfirmPlaceholderText,
                            confirmLabelAnim
                        )
                    }
                    onBlur={() =>
                        handleConfirmBlur(
                            confirmPassword,
                            setIsConfirmFocused,
                            setConfirmPlaceholderText,
                            confirmLabelAnim
                        )
                    }
                    secureTextEntry={true}
                    showPassword={showConfirmPassword}
                    setShowPassword={setShowConfirmPassword}
                    marginBottom={0.005}
                />

                <BlueButton text="Enter" onPress={handleSignup} classname="w-[75%]" />
            </View>
            <View className="items-center">
                <AdaptiveText size="sm" className2="text-center mb-8 text-theme-primary w-[75%]">
                    {error || confirmPasswordError}
                </AdaptiveText>
            </View>
        </View>
    );
};

SignUpForm.propTypes = {
    value: PropTypes.string.isRequired,
    formData: PropTypes.shape({
        password: PropTypes.string,
    }).isRequired,
    error: PropTypes.string,
    placeholderText: PropTypes.string.isRequired,
    confirmPlaceholderText: PropTypes.string.isRequired,
    confirmPassword: PropTypes.string.isRequired,
    confirmPasswordError: PropTypes.string,
    message: PropTypes.string,
    setIsFocused: PropTypes.func.isRequired,
    setIsConfirmFocused: PropTypes.func.isRequired,
    showPassword: PropTypes.bool.isRequired,
    showConfirmPassword: PropTypes.bool.isRequired,
    labelAnim: PropTypes.object.isRequired,
    confirmLabelAnim: PropTypes.object.isRequired,
    setValue: PropTypes.func.isRequired,
    setFormData: PropTypes.func.isRequired,
    setError: PropTypes.func.isRequired,
    setPlaceholderText: PropTypes.func.isRequired,
    setConfirmPlaceholderText: PropTypes.func.isRequired,
    setShowPassword: PropTypes.func.isRequired,
    setShowConfirmPassword: PropTypes.func.isRequired,
    setConfirmPassword: PropTypes.func.isRequired,
    setConfirmPasswordError: PropTypes.func.isRequired,
    handleSignup: PropTypes.func.isRequired,
};

export default SignUpForm;
