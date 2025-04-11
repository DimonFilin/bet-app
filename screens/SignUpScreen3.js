import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { themeColors } from '../hooks/themeColors.js';


export default function SignUpScreen1() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: email,
        password: ''
    });
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText("Password");
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!value) {
            setPlaceholderText("Your password");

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
        console.log(formData.password);
        if (!formData.password) {
            newErrors.password = 'Password is required field';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        setError('');
        return true;
    };

    const handleSignup = async () => {
        if (validateForm()) {
            try {
                const response = await createUser(formData.email, formData.password);
                // if (response) {
                //     navigation.navigate('SignUp2');
                // }
            } catch (error) {
                setMessage("Something went wrong. Try to input password again");
            }
        }
    };

    const createUser = async (email, password) => {
        try {
            const response = await fetch(`${API_URL}/user/createuser`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                })
            });

            const data = await response.json();
            console.log('Data:', data);
            return data;
        } catch (error) {
            console.error('Error:', error);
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
                                        setValue(text);
                                        setFormData({ ...formData, password: text });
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
                                className="py-[15px] mb-auto bg-white/20 rounded-[50px] w-[80vw] bg-theme-secondary"
                            >
                                <Text className="text-lg text-center text-white">Enter</Text>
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
