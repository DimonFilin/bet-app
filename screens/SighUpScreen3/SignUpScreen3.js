import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { useAuth } from '../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import ImagePickerNew from './ImagePickerNew.js';
import { api } from '../../dataConnection/apiRequests.js';


export default function SignUpScreen3() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        id: 0,
    });
    const [userId, setUserId] = useState(0);
    const { updateUser, user, login, token, completeRegistration } = useAuth();
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your name');
    const labelAnim = useRef(new Animated.Value(0)).current;
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        const getUserData = async () => {
            try {
                if (user && user.id) {
                    setUserId(user.id);
                    setFormData({ ...user });
                    console.log("User data loaded successfully:", user);
                } else {
                    console.log("User data not available yet, waiting...");
                    setTimeout(() => {
                        if (user && user.id) {
                            setUserId(user.id);
                            setFormData({ ...user });
                            console.log("User data loaded on retry:", user);
                        }
                    }, 500);
                }
            } catch (error) {
                console.error('Error loading user data:', error);
            }
        };

        getUserData();
    }, [user]);
    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText("Name");
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!value) {
            setPlaceholderText("Your Name");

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
        console.log(formData.name + "name");
        if (!formData.name) {
            setError('Name is required field');
            return false;
        } else if (formData.name.length < 3) {
            setError('Name must be at least 3 characters');
            return false;
        } else if (formData.name.length > 20) {
            setError('Name must be less than 20 characters');
            return false;
        }


        setError('');
        return true;
    };


    const handleSignup = async () => {
        if (validateForm()) {
            try {
                if (!user || !user.id) {
                    setError("User data not loaded. Please try again.");
                    return;
                }
                
                setIsLoading(true);
                console.log("Submitting form data:", formData);
                const data = await CheckForUserAndImage(formData.email, formData.password, formData.name, formData.id);

                console.log("Response data:", data);
                
                if (data && data.user) {
                    login({...data.user, password: formData.password}, data.access_token);
                    await completeRegistration();
                    navigation.navigate('Matches');
                } else {
                    setError("Failed to update user data");
                }
            } catch (error) {
                console.error("Error in handleSignup:", error);
                setError("Something went wrong. Try again");
            } finally {
                setIsLoading(false);
            }
        }
    };




    const CheckForUserAndImage = async (email, password, name, id) => {
        try {
            console.log("Checking user with email:", email);
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();
            console.log("Login response:", data);
            
            if (!response.ok) {
                if (response.status === 401) {
                    setError(data.message || 'Wrong email or password');
                    return null;
                } else {
                    setError('Something went wrong');
                    return null;
                }
            }
            
            if (!token) {
                console.error("Token is missing");
                setError("Authentication error");
                return null;
            }
            
            console.log("Initializing API with token");
            api.init(token);
            
            console.log("Updating user name for ID:", userId);
            const response2 = await api.put(`user/user/${userId}/change-name`, { 
                id: id, 
                name: name, 
                token: token 
            });
            
            console.log("Name update response:", response2);
            
            if (response2.status && !response2.ok) {
                if (response2.status === 401) {
                    setError(response2.message || 'Authentication error');
                    return null;
                } else {
                    setError('Failed to update user name');
                    return null;
                }
            }
            
            return data;
        } catch (error) {
            console.error('Error in CheckForUserAndImage:', error);
            setError("Network error occurred");
            return null;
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

                    <ImagePickerNew />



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
                                        setValue(text);
                                        setFormData({ ...formData, name: text });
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
                        <View className='items-center'>
                            <Text className="text-sm text-center mb-8 text-theme-primary w-[80%]">{message} </Text>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
