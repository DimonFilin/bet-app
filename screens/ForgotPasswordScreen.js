import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '@env';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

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
            console.log(email);
            
            const response = await fetch(`${API_URL}/auth/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();
            
            if (response.ok) {
                setSuccessMessage('Check your email to reset password');
                setTimeout(() => {
                    navigation.navigate('Login');
                }, 3000);
            } else {
                setError(data.message || 'Something went wrong');
            }
        } catch (error) {
            setError('Network error');
        }
    };

    return (
        <View className="flex-1 bg-white">
            <View className="justify-center flex-1 px-8">
                <Animated.Text 
                    entering={FadeInUp.duration(1000).springify()}
                    className="mb-8 text-3xl font-bold text-center"
                >
                    Reset Password
                </Animated.Text>

                <Animated.View 
                    entering={FadeInDown.duration(1000).springify()}
                    className="space-y-4"
                >
                    <TextInput
                        value={email}
                        onChangeText={(text) => {
                            setEmail(text.toLowerCase());
                            setError('');
                            setSuccessMessage('');
                        }}
                        placeholder="Enter your email"
                        placeholderTextColor="gray"
                        className="p-4 bg-gray-100 rounded-lg"
                    />

                    {error ? (
                        <Text className="text-center text-red-500">{error}</Text>
                    ) : null}

                    {successMessage ? (
                        <Text className="text-center text-green-500">{successMessage}</Text>
                    ) : null}

                    <TouchableOpacity
                        onPress={handleResetPassword}
                        className="p-4 rounded-lg bg-secondary"
                    >
                        <Text className="font-bold text-center text-white">
                            Send Reset Instructions
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('Login')}
                        className="mt-4"
                    >
                        <Text className="text-center text-primary">
                            Back to Login
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </View>
    );
}