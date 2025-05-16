import React, { useState, useRef } from 'react';
import { View, Animated, Pressable, ActivityIndicator, TouchableOpacity, Text } from 'react-native';
import { handleResetPassword } from './authForgotPasswordFunctions';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import PropTypes from 'prop-types';
import AdaptiveText from '../components/AdaptiveText';

const ForgotPasswordForm = ({
    formData,
    setFormData,
    error,
    setError,
    successMessage,
    setSuccessMessage,
    navigation,
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [, setPlaceholderText] = useState('Your email');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText('Email');
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!formData.email) {
            setPlaceholderText('Your email');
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
            <View className="flex items-center w-full ">
                <AnimatedTextInput
                    value={formData.email}
                    onChangeText={text => {
                        const lowerCaseText = text.toLowerCase();
                        setFormData({ ...formData, email: lowerCaseText });
                        setError('');
                    }}
                    placeholder={isFocused ? 'Your email' : 'Email'}
                    //error={error}
                    labelAnim={labelAnim}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    keyboardType="email-address"
                    className2="w-[75%]"
                    marginBottom={0.019}
                />
                {successMessage ? (
                    <AdaptiveText size="sm" className2="text-center text-green-500 mb-3">
                        {successMessage}
                    </AdaptiveText>
                ) : null}
                <Pressable
                    onPress={() =>
                        handleResetPassword(
                            formData.email.toLowerCase(),
                            msg => setError(msg),
                            msg => setSuccessMessage(msg),
                            loading => setIsLoading(loading),
                            navigation
                        )
                    }
                    disabled={isLoading}
                    className={`py-[15px] mb-auto rounded-[50px] w-[75%] ${isLoading ? 'bg-gray-500' : 'bg-theme-secondary'}`}
                >
                    {isLoading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <AdaptiveText size="lg" className2="text-center text-white">
                            Enter
                        </AdaptiveText>
                    )}
                </Pressable>
                <TouchableOpacity onPress={() => navigation.navigate('Login')} className="mt-4">
                    <AdaptiveText size="base" className2="text-center text-theme-primary">
                        Back to Login
                    </AdaptiveText>
                </TouchableOpacity>
            </View>
            <View className="mx-auto w-[75%] text-center justify-center items-center">
                <Text className="mb-10 text-sm text-center b-8 text-theme-primary sm:text-base md:text-2xl">
                    {error}
                </Text>
            </View>
        </View>
    );
};

ForgotPasswordForm.propTypes = {
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    error: PropTypes.string.isRequired,
    setError: PropTypes.func.isRequired,
    successMessage: PropTypes.string.isRequired,
    setSuccessMessage: PropTypes.func.isRequired,
    message: PropTypes.string.isRequired,
    navigation: PropTypes.object.isRequired,
};

export default ForgotPasswordForm;
