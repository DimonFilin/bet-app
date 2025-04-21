import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { themeColors } from '../hooks/themeColors.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../dataConnection/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import BlueButton from './components/BlueButton';

export default function SignUpScreen2() {
    const navigation = useNavigation();
    const route = useRoute();
    //const { email, password } = route.params || {};
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [isConfirmFocused, setIsConfirmFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [confirmPlaceholderText, setConfirmPlaceholderText] = useState('Confirm password');
    const labelAnim = useRef(new Animated.Value(0)).current;
    const confirmLabelAnim = useRef(new Animated.Value(0)).current;
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

    useEffect(() => {
        const getEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('email');
                if (storedEmail) {
                    const email = JSON.parse(storedEmail);
                    setFormData(prev => ({ ...prev, email: email }));
                    console.log(`Email loaded: ${email}`);
                    await AsyncStorage.removeItem('email');
                }
            } catch (error) {
                console.error('Error loading email:', error);
            }
        };

        getEmail();
    }, []);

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

    const handleConfirmFocus = () => {
        setIsConfirmFocused(true);
        setConfirmPlaceholderText("Confirm password");
        Animated.timing(confirmLabelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleConfirmBlur = () => {
        if (!confirmPassword) {
            setConfirmPlaceholderText("Confirm password");

            Animated.timing(confirmLabelAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }).start();
        }
        setIsConfirmFocused(false);
    };

    const labelTop = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -8], // from inside to above the input
    });

    const labelFontSize = labelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
    });

    const confirmLabelTop = confirmLabelAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [18, -8],
    });

    const confirmLabelFontSize = confirmLabelAnim.interpolate({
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
        if (!formData.password) {
            setError('Password is required field');
            return false;
        } else if (formData.password.length < 8) {
            setError('Password must be at least 8 characters');
            return false;
        }

        if (!confirmPassword) {
            setConfirmPasswordError('Please confirm your password');
            return false;
        } else if (formData.password !== confirmPassword) {
            setConfirmPasswordError('Passwords do not match');
            return false;
        }

        setError('');
        setConfirmPasswordError('');
        return true;
    };


    const handleSignup = async () => {
        if (validateForm()) {
            try {
                const response = await createUser(formData.email, formData.password);
                const response2 = await CheckForUser(formData.email, formData.password);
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

                login({...data.user, password: formData.password}, data.access_token);
                
                setTimeout(() => {
                    navigation.navigate('SignUp3');
                }, 100);
            } catch (error) {
                console.error(error.message);
                console.log("Cathed error");
                setError("Something went wrong. Try to input password again");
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
                    name: 'none'
                })
            });

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error:', error);
            throw error;
        }
    };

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
                            <View className={`px-0 py-0 mb-0 border ${error ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}>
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
                                <View className="flex-row items-center">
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
                                            flex: 1,
                                        }}
                                        className="text-white"
                                        secureTextEntry={!showPassword}
                                    />
                                    <Pressable 
                                        onPress={() => setShowPassword(!showPassword)}
                                        className="mr-4"
                                    >
                                        <Ionicons 
                                            name={showPassword ? "eye-off" : "eye"} 
                                            size={24} 
                                            color="white" 
                                        />
                                    </Pressable>
                                </View>
                            </View>
                            {error ? (
                                <Text className="mb-2 text-xs text-red-500">{error}</Text>
                            ) : null}

                            {/* Confirm Password Field */}
                            <View className={`px-0 py-0 mb-3 border ${confirmPasswordError ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10 mt-4`}>
                                <Animated.Text
                                    style={{
                                        position: 'absolute',
                                        left: 20,
                                        top: confirmLabelTop,
                                        fontSize: confirmLabelFontSize,
                                        color: confirmPasswordError ? 'red' : 'white',
                                        backgroundColor: 'black',
                                        paddingHorizontal: 4,
                                        zIndex: 1,
                                    }}
                                >
                                    {confirmPlaceholderText}
                                </Animated.Text>

                                <View className="flex-row items-center">
                                    <TextInput
                                        value={confirmPassword}
                                        onChangeText={(text) => {
                                            setConfirmPassword(text);
                                            setConfirmPasswordError('');
                                        }}
                                        onFocus={handleConfirmFocus}
                                        onBlur={handleConfirmBlur}
                                        placeholder={isConfirmFocused ? '' : ''}
                                        placeholderTextColor="gray"
                                        style={{
                                            height: 60,
                                            borderRadius: 50,
                                            paddingHorizontal: 20,
                                            backgroundColor: 'transparent',
                                            color: 'white',
                                            fontSize: 16,
                                            borderWidth: 0,
                                            flex: 1,
                                        }}
                                        className="text-white"
                                        secureTextEntry={!showConfirmPassword}
                                    />
                                    <Pressable 
                                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="mr-4"
                                    >
                                        <Ionicons 
                                            name={showConfirmPassword ? "eye-off" : "eye"} 
                                            size={24} 
                                            color="white" 
                                        />
                                    </Pressable>
                                </View>
                            </View>
                            {confirmPasswordError ? (
                                <Text className="mb-2 text-xs text-red-500">{confirmPasswordError}</Text>
                            ) : null}
                            {/* <Pressable
                                onPress={handleSignup}
                                className="py-[15px] mb-auto bg-white/20 rounded-[50px] w-[80vw] bg-theme-secondary"
                            >
                                <Text className="text-lg text-center text-white">Enter</Text>
                            </Pressable> */}
                            <BlueButton
                            text="Enter"
                            onPress={handleSignup}
                            classname='w-[80%]'
                            ></BlueButton>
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
