import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { Keyboard } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { API_URL } from '@env';
import { LinearGradient } from 'expo-linear-gradient';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [formData, setFormData] = useState({
        email: ''
    });
    const validateEmail = () => {
        if (!formData.email) {
            setError('Email is required');
            return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Invalid email format');
            return false;
        }
        return true;
    };

    const handleResetPassword = async () => {
        if (!validateEmail()) return;

        try {
            setIsLoading(true);
            console.log(formData.email);

            const response = await fetch(`${API_URL}/auth/forgot-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: formData.email })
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
            }

        } catch (error) {
            setError('Network error');
        }
    };

    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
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
        if (!value) {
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
        outputRange: [18, -8], // from inside to above the input
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
    });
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

    return (
        <LinearGradient
            className="justify-between flex-1 w-full h-full"
            colors={['#00254F', '#090C0C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            <StatusBar style="light" />

            {/* Title */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >


                <View className="items-center w-full h-full ">
                    <View className="w-full h-[20%] ">
                    </View>
                    <View className='h-[20%] w-full flex justify-утв items-center'>
                        <Image
                            source={require('../assets/logo1.png')}
                            className="w-[80%] h-full "
                            resizeMode="contain"
                        />
                    </View>

                    {/* Form */}
                    <View className="justify-between flex-1 w-full mx-4">
                        <View className="flex items-center w-full ">
                            <View className={`px-0 py-0 mb-4 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}>
                                {/* Floating Label */}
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

                                {/* Input Field */}
                                <TextInput
                                    value={value}
                                    onChangeText={(text) => {
                                        const lowerCaseText = text.toLowerCase();
                                        setValue(lowerCaseText);
                                        setFormData({ ...formData, email: lowerCaseText });
                                        setError('');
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
                                {/* {error ? (
                                    <Text className="text-center text-red-500">{error}</Text>
                                ) : null} */}

                                
                            </View>
                            {successMessage ? (
                                    <Text className="text-center text-green-500">{successMessage}</Text>
                                ) : null}
                            {error ? (
                                <Text className="mb-2 text-xs text-red-500">{error}</Text>
                            ) : null}
                            <Pressable
                                onPress={handleResetPassword}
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
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}