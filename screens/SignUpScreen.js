import { View, Text, Image, StatusBar, TextInput, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import Animated, { FadeInUp, FadeInDown, useAnimatedStyle, withSpring } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { theme } from '../tailwind.config.js';

export default function SignUpScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        name: '',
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

        if (!formData.name) {
            newErrors.name = 'Name is required field';
        } else if (formData.name.length > 10) {
            newErrors.name = 'Name cant be more than 10 characters';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required field';
        } else if (formData.name.length > 8) {
            newErrors.name = 'Name cant be less than 8 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = async () => {
        if (validateForm()) {
            const response = await createUser(formData.email, formData.password, formData.name);
            navigation.navigate('Login')
        } else {
            console.log('Wrong format');
        }
    };

    const createUser = async (email, password, name) => {
        try {
            const response = await fetch(`${API_URL}/user/createuser`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password,

                })
            });

            const data = await response.json();
            console.log('Data:', data);
            return data;
        } catch (error) {
            console.error('Error :', error);
            throw error;
        }
    };

    // const animatedStyle = useAnimatedStyle(() => {
    //     return {
    //         transform: [{
    //             translateY: withSpring(keyboardOpen ? -180 : 0)
    //         }],
    //     };
    // });
    return (

        <View className="w-full h-full bg-background">
            <StatusBar style="light" />
            <Animated.Image source={require('../assets/background.png')} className={`w-full h-full ${keyboardOpen ? 'top-[-190px] ' : 'top-[-20px] '}`} />
            <View className="absolute w-full h-full">
                <Animated.View
                    className={`flex-row justify-around w-full  ${keyboardOpen ? 'top-[-210px]' : 'top-[-20px] '}`}
                >
                    <Animated.Image entering={FadeInUp.delay(0).duration(1000).springify()} className="h-[240] w-[80] " source={require('../assets/light.png')} />
                    <Animated.Image entering={FadeInUp.delay(200).duration(1000).springify()} className="h-[160] w-[65]" source={require('../assets/light.png')} />

                </Animated.View >

                {/* Title */}
                {!keyboardOpen && <View className="flex items-center pt-3">
                    <Animated.View entering={FadeInUp.duration(1000).springify()}>
                        <Text className="text-5xl font-bold text-white">SignUp</Text>
                    </Animated.View>

                    {/* <Animated.Text entering={FadeInUp.duration(1000).springify()} className="text-5xl font-bold text-white">
                        SignUp
                    </Animated.Text> */}
                </View>
                }
                {/* title and form */}
                <View className={`justify-end flex-1 w-full ${keyboardOpen ? 'pt-0' : 'pt-20'} pb-2 `}>
                    {/* form */}
                    <View className="flex items-center mx-4 space-y-2">
                        <Animated.View entering={FadeInDown.duration(1000).springify()} className="w-full ">
                            <View className={`w-full p-5 ${errors.name ? 'mb-0' : 'mb-6'}    bg-black/5 rounded-2xl`}>
                                <TextInput
                                    value={formData.name}
                                    onChangeText={(text) => {
                                        setFormData({ ...formData, name: text });
                                        if (errors.name) {
                                            setErrors({ ...errors, name: '' });
                                        }
                                    }}
                                    placeholder="Name" placeholderTextColor="gray" />
                            </View>
                            {errors.name && (
                                <Text className="text-sm text-red-500">{errors.name}</Text>
                            )}
                        </Animated.View>
                        <Animated.View entering={FadeInDown.duration(1000).springify()} className="w-full ">
                            <View className={`w-full p-5 ${errors.email ? 'mb-0' : 'mb-6'} bg-black/5 rounded-2xl`}>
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
                            <View className={`flex-row items-center w-full p-5 ${errors.password ? 'mb-0' : 'mb-6'}  bg-black/5 rounded-2xl`}>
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

                        <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="w-full">
                            <TouchableOpacity
                                onPress={handleSignup}
                                style={{ width: '100%', padding: 12, marginBottom: 12, backgroundColor: theme.extend.colors.secondary.DEFAULT, borderRadius: 16 }}
                            >
                                <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', color: 'white' }}>
                                    SignUp
                                </Text>
                            </TouchableOpacity>
                        </Animated.View>
                        <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="flex-row justify-center">
                            <Text style={{ fontSize: 16, color: 'black' }}>Already have an account?</Text>

                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text className="text-primary">Login
                                </Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </View>
                </View>
            </View>
        </View>

    )
}