import { View, Text, Image, StatusBar, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { themeColors } from '../hooks/themeColors.js';


export default function SignUpScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);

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
        let newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required field';
        } else if (formData.email.length > 15) {
            newErrors.email = 'Email cant be more than 15 characters';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Wrong email format';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required field';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = async () => {
        if (validateForm()) {
            const response = await createUser(formData.email, formData.password);
            navigation.navigate('Login');
        } else {
            console.log('Wrong format');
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
                            <View className="p-5 mb-4 bg-black/5 border border-white/50 rounded-[50px] w-[80vw]">
                                <TextInput
                                    value={formData.email}
                                    onChangeText={(text) => {
                                        setFormData({ ...formData, email: text });
                                        if (errors.email) {
                                            setErrors({ ...errors, email: '' });
                                        }
                                    }}
                                    placeholder="Email"
                                    placeholderTextColor="gray"
                                    className="text-white"
                                />
                            </View>

                            <Pressable 
                                onPress={handleSignup}
                                className="p-4 mb-3 bg-white/20 rounded-[50px] w-[80vw] bg-theme-secondary"
                            >
                                <Text className="text-lg font-bold text-center text-white">SignUp</Text>
                            </Pressable>
                        </View>
                        <Text className="mb-8 text-sm text-center text-theme-primary">123</Text>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
