import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../dataConnection/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import BlueButton from '../components/BlueButton';

export default function LoginScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const { login } = useAuth();
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;
    const [showPassword, setShowPassword] = useState(false);
    useEffect(() => {
        const getEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('email');
                console.log(storedEmail);
                if (storedEmail) {
                    const email = JSON.parse(storedEmail);
                    setFormData(prev => ({ ...prev, email: email }));
                    console.log(`Email loaded: ${email}`);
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
        if (!formData.password) {
            setError('Password is required field');
            return false;
        } 
        setError('');
        return true;
    };


    const handleSignup = async () => {
        if (validateForm()) {
            try {
                setIsLoading(true);
                const response2 = await CheckForUser(formData.email, formData.password);
                const data = await response2.json();
                
                if (!response2.ok) {
                    if(response2.status == 403){}
                    if (response2.status === 401) {
                        setError('Wrong email or password');
                    } else {
                        setError('Something went wrong');
                    }
                    setIsLoading(false);
                    return;
                }

                await login({...data.user, password: formData.password}, data.access_token);
                
                if (data.user.name !== 'none') {
                    await AsyncStorage.removeItem('email');
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'Matches' }]
                    });
                } else {
                    navigation.reset({
                        index: 0,
                        routes: [{ name: 'SignUp3' }]
                    });
                }
            } catch (error) {
                console.error('Error during login:', error);
                setError("Something went wrong. Try to input password again");
                setIsLoading(false);
            }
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
            console.error('Error during login request:', error);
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
                            source={require('../../assets/logo1.png')}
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
                            {/* <Pressable
                                onPress={handleSignup}
                                disabled={isLoading}
                                className={`py-[15px] mb-auto rounded-[50px] w-[80vw] ${isLoading ? 'bg-gray-500' : 'bg-theme-secondary'}`}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <Text className="text-lg text-center text-white">Enter</Text>
                                )}
                            </Pressable> */}
                            <BlueButton
                            text="Enter"
                            onPress={handleSignup}
                            disabled={isLoading}
                            classname='w-[80%]'
                            ></BlueButton>
                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate('ForgotPassword');
                                }}
                                className="mt-4"
                            >
                                <Text className="text-center text-theme-primary">
                                    Forget your password?
                                </Text>
                            </TouchableOpacity>
                           
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}