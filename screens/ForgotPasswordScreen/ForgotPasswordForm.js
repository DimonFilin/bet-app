import React, { useState, useRef } from 'react';
import { View, Text, Animated, TextInput, Pressable, ActivityIndicator, TouchableOpacity } from 'react-native';
import { validateEmail, handleResetPassword } from './authForgotPasswordFunctions';
import AdaptiveText from '../components/AdaptiveText';

const ForgotPasswordForm = ({ 
    formData, 
    setFormData, 
    error, 
    setError,
    successMessage,
    setSuccessMessage,
    message, 
    navigation 
}) => {
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your email');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText("Email");
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!formData.email) {
            setPlaceholderText("Your email");
            Animated.timing(labelAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }).start();
        }
        setIsFocused(false);
    };

    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -8],
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
    });

    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full ">
                <View className={`px-0 py-0 mb-4 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}>
                    <Animated.Text
                        style={{
                            position: 'absolute',
                            left: 20,
                            top: labelTop,
                            fontSize: labelFontSize,
                            color: error ? 'red' : 'white',
                            backgroundColor: 'black',
                            paddingHorizontal: 4,
                            zIndex: 1,
                        }}
                    >
                        {placeholderText}
                    </Animated.Text>

                    <TextInput
                        value={formData.email}
                        onChangeText={(text) => {
                            setFormData({ ...formData, email: text });
                        }}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholder={isFocused ? '' : ''}
                        placeholderTextColor="gray"
                        style={{
                            height: 60,
                            borderRadius: 50,
                            paddingHorizontal: 20,
                            backgroundColor: 'transparent',
                            color: 'white',
                            fontSize: 16,
                            borderWidth: 0,
                        }}
                        className="text-white"
                    />
                </View>
                {successMessage ? (
                    <AdaptiveText size="base" className2="text-center text-green-500">{successMessage}</AdaptiveText>
                ) : null}
                {error ? (
                    <AdaptiveText size="xs" className2="mb-2 text-red-500">{error}</AdaptiveText>
                ) : null}
                <Pressable
                    onPress={() => handleResetPassword(
                        formData.email.toLowerCase(),
                        (msg) => setError(msg),
                        (msg) => setSuccessMessage(msg),
                        (loading) => setIsLoading(loading),
                        navigation
                    )}
                    disabled={isLoading}
                    className={`py-[15px] mb-auto rounded-[50px] w-[80vw] ${isLoading ? 'bg-gray-500' : 'bg-theme-secondary'}`}
                >
                    {isLoading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <AdaptiveText size="lg" className2="text-center text-white">Enter</AdaptiveText>
                    )}
                </Pressable>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}
                    className="mt-4"
                >
                    <AdaptiveText size="base" className2="text-center text-theme-primary">
                        Back to Login
                    </AdaptiveText>
                </TouchableOpacity>
            </View>
            <View className='w-[60%]'>
                <Text className="textSize-sm text-center b-8 text-theme-primary">{message}</Text>
            </View>
        </View>
    );
};

export default ForgotPasswordForm; 