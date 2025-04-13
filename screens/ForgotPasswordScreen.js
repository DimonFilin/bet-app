import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '@env';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [keyboardOpen, setKeyboardOpen] = useState(false);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
                setKeyboardOpen(true);
            }
        );
        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                setKeyboardOpen(false);
            }
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    const validateEmail = () => {
        if (!email) {
            setError('Email is required');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Invalid email format');
            return false;
        }
        return true;
    };

    const handleResetPassword = async () => {
        if (!validateEmail()) return;

        try {
            setIsLoading(true);
            console.log(email);

            const response = await fetch(`${API_URL}/auth/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: email })
            });

            const data = await response.json();

            if (response.ok) {
                setIsLoading(false);
                setSuccessMessage('Check your email to reset password');
                setTimeout(() => {
                    navigation.navigate('SignUp1');
                }, 3000);
            } else {
                setError(data.message || 'Something went wrong');
                setIsLoading(false);
            }

        } catch (error) {
            setError('Network error');
            setIsLoading(false);
        }
    };

    return (
        <LinearGradient
            className="justify-between flex-1 w-full h-full"
            colors={['#00254F', '#090C0C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            <StatusBar style="light" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View className="items-center w-full h-full">
                    <View className="w-full h-[20%]"></View>
                    <View className='h-[20%] w-full flex justify-center items-center'>
                        <Image
                            source={require('../assets/logo1.png')}
                            className="w-[80%] h-full"
                            resizeMode="contain"
                        />
                    </View>

                    <View className="justify-between flex-1 w-full mx-4">
                        <View className="flex items-center w-full">
                            <View className={`px-0 py-0 mb-4 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}>
                                <TextInput
                                    value={email}
                                    onChangeText={(text) => {
                                        setEmail(text);
                                        setError('');
                                    }}
                                    placeholder="Your email"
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
                            
                            {error ? (
                                <Text className="mb-2 text-xs text-red-500">{error}</Text>
                            ) : null}

                            {successMessage ? (
                                <Text className="mb-2 text-xs text-green-500">{successMessage}</Text>
                            ) : null}

                            <Pressable
                                onPress={handleResetPassword}
                                disabled={isLoading}
                                className={`py-[15px] mb-auto rounded-[50px] w-[80vw] ${isLoading ? 'bg-gray-500' : 'bg-theme-secondary'}`}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text className="text-lg text-center text-white">Reset Password</Text>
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
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}