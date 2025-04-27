import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BlueButton from '../components/BlueButton';
import { handleConfirmFocus, handleConfirmBlur } from './handlers';
import { handleFocus, handleBlur } from '../SignUpScreen1/handlers';
import { AnimatedTextInput } from '../components/AnimatedTextInput';

export const SignUpForm = ({
    value, setValue, formData, setFormData, error, setError, isFocused, setIsFocused, isConfirmFocused, setIsConfirmFocused, placeholderText,
    setPlaceholderText, confirmPlaceholderText, setConfirmPlaceholderText, labelAnim, confirmLabelAnim,
    showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, confirmPassword,
    setConfirmPassword, confirmPasswordError, setConfirmPasswordError, handleSignup, message
}) => {
    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full">
                <View className="flex-row items-center w-[80%]">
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
                        secureTextEntry={!showPassword}
                    />
                    <Pressable 
                        onPress={() => setShowPassword(!showPassword)}
                        className="absolute right-4 z-10"
                    >
                        <Ionicons 
                            name={showPassword ? "eye-off" : "eye"} 
                            size={24} 
                            color="white" 
                        />
                    </Pressable>
                </View>

                <View className="flex-row items-center w-[80%] mt-4">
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
                        secureTextEntry={!showConfirmPassword}
                    />
                    <Pressable 
                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 z-10"
                    >
                        <Ionicons 
                            name={showConfirmPassword ? "eye-off" : "eye"} 
                            size={24} 
                            color="white" 
                        />
                    </Pressable>
                </View>

                <BlueButton
                    text="Enter"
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