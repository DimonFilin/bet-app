import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { themeColors } from '../hooks/themeColors.js';
import { useAuth } from '../dataConnection/AuthContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../dataConnection/apiRequests.js';

export default function SignUpScreen1() {
    const navigation = useNavigation();
    const { isAuthenticated, loadStoredData, isRegistrationComplete, user, login } = useAuth();
    const [formData, setFormData] = useState({
        email: ''
    });
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your email');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const checkAuth = async () => {
            
            await loadStoredData();
            setTimeout(async () => {
                console.log(user.email, user.password);
                if (isAuthenticated) {
                    const response2 = await CheckForUser(user.email, user.password);
                    const data = await response2.json();

                    if (!response2.ok) {
                        if(response2.status == 403){}
                        if (response2.status === 401) {
                            setError(data.message || 'Wrong email or password');
                        } else {
                            setError('Something went wrong');
                        }
                        return;
                    }
                   
                    login({...data.user, password: user.password}, data.access_token);
               
                    if (isRegistrationComplete) {
                        navigation.replace('Matches');
                    } else {
                        navigation.replace('SignUp3');
                    }
                }
               
              }, 1000);             
            
        };
        
        checkAuth();
    }, [isAuthenticated]);
    
    const CheckForUser = async (email, password) => {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,

                })
            });
            return response;
        } catch (error) {
            console.error('Error :', error);
            throw error;
        }
    };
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

    const validateForm = () => {
        if (!formData.email) {
            setError('Email is required field');
            return false;
        } else if (formData.email.length > 50) {
            setError('Email cant be more than 50 characters');
            return false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            setError('Wrong email format');
            return false;
        }

        setError('');
        return true;
    };

    const handleSignup = async () => {
        if (validateForm()) {
            try {
                setIsLoading(true);
                const response = await checkEmail(formData.email);
                // if (response) {
                //     navigation.navigate('SignUp2');
                // }
            } catch (error) {
                setMessage("Something went wrong. Try to input email again");
                setIsLoading(false);
            }
        }
    };

    const checkEmail = async (email) => {
        const lowercaseEmail = email.toString().toLowerCase();

        try {
            const response = await fetch(`${API_URL}/user/check-email`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: lowercaseEmail
                })
            });

            if (!response.ok) {
                setError("Something went wrong. Try to input email again");
                console.log(`HTTP error! status: ${response.status}`);
                setIsLoading(false);
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();


            switch (data.status) {
                case 'available':
                    console.log("Available, go to signup2");
                    await AsyncStorage.setItem('email', JSON.stringify(lowercaseEmail));
                    navigation.navigate('SignUp2');
                    setIsLoading(false);
                    return true;
                case 'deleted':
                    console.log("This account was deleted");
                    setError(data.message || "This account was deleted");
                    setIsLoading(false);
                    return false;
                case 'taken':
                    console.log("This account was taken");
                    //setError(data.message || "Email already taken");
                    await AsyncStorage.setItem('email', JSON.stringify(lowercaseEmail));
                    navigation.navigate('Login');
                    setIsLoading(false);
                    return true;
                default:
                    console.log("Unknown status");
                    setError("Unknown status");
                    setIsLoading(false);
                    return false;
            }
        } catch (error) {
            console.error('Error:', error);
            setError("Network error occurred");
            setIsLoading(false);
            throw error;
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
                                        setValue(text);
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
                            </View>
                            {error ? (
                                <Text className="mb-2 text-xs text-red-500">{error}</Text>
                            ) : null}
                            <Pressable
                                onPress={handleSignup}
                                disabled={isLoading}
                                className={`py-[15px] mb-auto rounded-[50px] w-[80vw] ${isLoading ? 'bg-gray-500' : 'bg-theme-secondary'}`}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text className="text-lg text-center text-white">Enter</Text>
                                )}
                            </Pressable>
                        </View>
                        <View className='w-[80%]'>
                            <Text className="text-sm text-center b-8 text-theme-primary">{message}</Text>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
