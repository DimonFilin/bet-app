import React, { useState, useRef } from 'react';
import { View, Text, Animated, TextInput, Pressable, ActivityIndicator, TouchableOpacity } from 'react-native';
import { validateEmail, handleResetPassword } from './authForgotPasswordFunctions';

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
                    <Text className="text-center text-green-500">{successMessage}</Text>
                ) : null}
                {error ? (
                    <Text className="mb-2 text-xs text-red-500">{error}</Text>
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
                        <Text className="text-lg text-center text-white">Enter</Text>
                    )}
                </Pressable>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Login')}
                    className="mt-4"
                >
                    <Text className="text-center text-theme-primary">
                        Back to Login
                    </Text>
                </TouchableOpacity>
            </View>
            <View className='w-[60%]'>
                <Text className="text-sm text-center b-8 text-theme-primary">{message}</Text>
            </View>
        </View>
    );
};

export default ForgotPasswordForm; 