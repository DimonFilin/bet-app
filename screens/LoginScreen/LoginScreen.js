import { View, Text, Image, StatusBar, TextInput, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import Animated, { FadeInUp, FadeInDown, useAnimatedStyle, withSpring } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native';
import { Keyboard } from 'react-native';
import { useAuth } from '../../dataConnection/AuthContext';
import ErrorModal from './ErrorModal';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const [modalError, setModalError] = useState('');
    const [showErrorModal, setShowErrorModal] = useState(false);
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
        }
        // } else if (formData.email.length > 15) {
        //     newErrors.email = 'Email cant be more than 15 characters';
        // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        //     newErrors.email = 'Wrong email format';
        // }

        if (!formData.password) {
            newErrors.password = 'Password is required field';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (validateForm()) {
            try {
                const response = await CheckForUser(formData.email, formData.password);
                const data = await response.json();
    
                // Проверяем статус только один раз
                if (!response.ok) {
                    if (response.status === 401) {
                        setModalError(data.message || 'Wrong email or password');
                    } else {
                        setModalError('Something went wrong');
                    }
                    setShowErrorModal(true);
                    return;
                }
    
                // Если все хорошо, выполняем вход
                login(data.user, data.access_token);
                navigation.navigate('Matches');
    
            } catch (error) {
                setModalError('Server connection error');
                setShowErrorModal(true);
            }
        }
    };

    const CheckForUser = async (email, password) => {
        try {
            const response = await fetch('http://192.168.100.14:3000/auth/login', {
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

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{
                translateY: withSpring(keyboardOpen ? -100 : 0)
            }],
        };
    });
    return (
        <View >

            <View className={'w-full h-full bg-background'}>

                <Image source={require('../../assets/background.png')} className="top-0 w-full h-full" />
                <View className="absolute w-full h-full">
                    <Animated.View
                        className="flex-row justify-around w-full top-[-20px] "
                        style={{
                            transform: [{
                                translateY: keyboardOpen ? 10 : 0
                            }]
                        }}
                    >
                        <Animated.Image entering={FadeInUp.delay(0).duration(1000).springify()} style={animatedStyle} className="h-[240] w-[80] " source={require('../../assets/light.png')} />
                        <Animated.Image entering={FadeInUp.delay(200).duration(1000).springify()} style={animatedStyle} className="h-[160] w-[65]" source={require('../../assets/light.png')} />

                    </Animated.View >

                    {/* Title */}
                    {!keyboardOpen && <View className="flex items-center pt-3">
                        <Animated.Text entering={FadeInUp.duration(1000).springify()} className="text-5xl font-bold text-white">
                            Login
                        </Animated.Text>
                    </View>
                    }
                    {/* title and form */}
                    <View className={`justify-around flex-1 w-full ${keyboardOpen ? 'pt-10' : 'pt-20'} pb-10 `}>
                        {/* form */}
                        <View className="flex items-center mx-4 space-y-4">
                            <Animated.View entering={FadeInDown.duration(1000).springify()} className="w-full ">
                                <View className='w-full p-5 bg-black/5 rounded-2xl'>
                                    <TextInput
                                        value={formData.email}
                                        onChangeText={(text) => {
                                            setFormData({ ...formData, email: text });
                                            if (errors.email) {
                                                setErrors({ ...errors, email: '' });
                                            }
                                        }}
                                        placeholder="Email" placeholderTextColor="gray" />
                                </View>
                                {errors.email && (
                                    <Text className="text-sm text-red-500">{errors.email}</Text>
                                )}
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="w-full">
                                <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")} className="items-end w-full">
                                    <Text className="text-primary">Forgot password?
                                    </Text>
                                </TouchableOpacity>
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="w-full">
                                <View className='flex-row items-center w-full p-5 mb-0 bg-black/5 rounded-2xl'>
                                    <TextInput
                                        value={formData.password}
                                        onChangeText={(text) => {
                                            setFormData({ ...formData, password: text });
                                            if (errors.password) {
                                                setErrors({ ...errors, password: '' });
                                            }
                                        }}
                                        placeholder="Password"
                                        placeholderTextColor="gray"
                                        secureTextEntry={!showPassword}
                                        className="flex-1"
                                    />
                                    <TouchableOpacity
                                        onPress={() => setShowPassword(!showPassword)}
                                        className="pl-2"
                                    >
                                        <Text style={{ fontSize: 15 }}>
                                            {showPassword ? '👁️' : '👁️‍🗨️ '}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                {errors.password && (
                                    <Text className="mt-1 text-sm text-red-500">{errors.password}</Text>
                                )}
                            </Animated.View>

                            <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="w-full">
                                <TouchableOpacity
                                    onPress={handleLogin}
                                    className="w-full p-3 mb-3 bg-secondary rounded-2xl">
                                    <Text className="text-xl font-bold text-center text-white">Login</Text> </TouchableOpacity>
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="flex-row justify-center">
                                <Text>Don't have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                                    <Text className="text-primary">SignUP
                                    </Text>
                                </TouchableOpacity>
                            </Animated.View>
                        </View>
                    </View>
                </View>

            </View>
            <ErrorModal 
            showErrorModal={showErrorModal} 
            setShowErrorModal={(value) => {
                console.log('setting modal visibility to:', value); 
                setShowErrorModal(value);
            }} 
            error={modalError} 
        />
        </View>
    )
}