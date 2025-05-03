import React from 'react';
import { View, Text } from 'react-native';
import BlueButton from '../components/BlueButton';
import { handleConfirmFocus, handleConfirmBlur } from './handlers';
import { handleFocus, handleBlur } from '../SignUpScreen1/handlers';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import AdaptiveText from '../components/AdaptiveText';

export const SignUpForm = ({
    value, setValue, formData, setFormData, error, setError, isFocused, setIsFocused, isConfirmFocused, setIsConfirmFocused, placeholderText,
    setPlaceholderText, confirmPlaceholderText, setConfirmPlaceholderText, labelAnim, confirmLabelAnim,
    showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, confirmPassword,
    setConfirmPassword, confirmPasswordError, setConfirmPasswordError, handleSignup, message
}) => {
    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full">
                <AnimatedTextInput
                    value={value}
                    onChangeText={(text) => {
                        setValue(text);
                        setFormData({ ...formData, password: text });
                        setError('');
                    }}
                    placeholder={placeholderText}
                    error={error}
                    labelAnim={labelAnim}
                    onFocus={() => handleFocus(setIsFocused, setPlaceholderText, labelAnim, "Password")}
                    onBlur={() => handleBlur(value, setIsFocused, setPlaceholderText, labelAnim, "Your password")}
                    secureTextEntry={true}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                />

                <AnimatedTextInput
                    value={confirmPassword}
                    onChangeText={(text) => {
                        setConfirmPassword(text);
                        setConfirmPasswordError('');
                    }}
                    placeholder={confirmPlaceholderText}
                    error={confirmPasswordError}
                    labelAnim={confirmLabelAnim}
                    onFocus={() => handleConfirmFocus(setIsConfirmFocused, setConfirmPlaceholderText, confirmLabelAnim)}
                    onBlur={() => handleConfirmBlur(confirmPassword, setIsConfirmFocused, setConfirmPlaceholderText, confirmLabelAnim)}
                    secureTextEntry={true}
                    showPassword={showConfirmPassword}
                    setShowPassword={setShowConfirmPassword}
                />

                <BlueButton
                    text="Enter"
                    onPress={handleSignup}
                    classname='w-[80%]'
                />
            </View>
            <View className='items-center'>
                <AdaptiveText size="sm" className2="text-center mb-8 text-theme-primary w-[80%]">{message}</AdaptiveText>
            </View>
        </View>
    );
}; 