import { View, Text, Animated, Pressable, Image, StatusBar, KeyboardAvoidingView, Platform, TextInput, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { useNavigation } from '@react-navigation/native';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';
import { Keyboard } from 'react-native';
import { API_URL } from '@env';
import { themeColors } from '../../hooks/themeColors.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../dataConnection/AuthContext';

export default function LoginScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const { login, isRegistrationComplete } = useAuth();
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        const getEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('email');
                if (storedEmail) {
                    const email = JSON.parse(storedEmail);
                    setFormData(prev => ({ ...prev, email: email }));
                    console.log(`Email loaded: ${email}`);
                    //await AsyncStorage.removeItem('email');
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
        console.log(formData.password);
        if (!formData.password) {
            setError('Password is required field');
            return false;
        } else if (formData.password.length < 8) {
            setError('Password must be at least 8 characters');
            return false;
        }

        setError('');
        return true;
    };


    const handleSignup = async () => {
        if (validateForm()) {
            try {
                setIsLoading(true);
                console.log("User data^");
                console.log(formData);
                const response2 = await CheckForUser(formData.email, formData.password);
                const data = await response2.json();
                console.log(response2.status+"status");
                if (!response2.ok) {
                    if(response2.status == 403){}
                    if (response2.status === 401) {
                        setError(data.message || 'Wrong email or password');
                    } else {
                        setError('Something went wrong');
                    }
                    setIsLoading(false);
                    return;
                }

                login({...data.user, password: formData.password}, data.access_token);
                
                // Проверяем имя пользователя напрямую из данных
                if (data.user.name !== 'none') {
                    navigation.navigate('Matches');
                } else {
                    navigation.navigate('SignUp3');
                }
            } catch (error) {
                console.error(error.message);
                console.log("Cathed error");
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
                        <View className='items-center'>
                            <Text className="text-sm text-center mb-8 text-theme-primary w-[80%]">{message} </Text>
                        </View>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}


// import { View, Text, Image, StatusBar, TextInput, TouchableOpacity } from 'react-native'
// import React, { useState, useEffect } from 'react'
// import Animated, { FadeInUp, FadeInDown, useAnimatedStyle, withSpring } from 'react-native-reanimated'
// import { useNavigation } from '@react-navigation/native';
// import { Keyboard } from 'react-native';
// import { useAuth } from '../../dataConnection/AuthContext';
// import ErrorModal from './ErrorModal';
// import { API_URL } from '@env';
// import { Ionicons } from '@expo/vector-icons';
// import { themeColors } from '../../hooks/themeColors.js';

// export default function LoginScreen() {
//     const navigation = useNavigation();
//     const [formData, setFormData] = useState({
//         email: '',
//         password: ''
//     });
//     const [keyboardOpen, setKeyboardOpen] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [showPassword, setShowPassword] = useState(false);
//     const { login } = useAuth();
//     const [modalError, setModalError] = useState('');
//     const [showErrorModal, setShowErrorModal] = useState(false);
//     useEffect(() => {
//         const keyboardDidShowListener = Keyboard.addListener(
//             'keyboardDidShow',
//             () => {
//                 setKeyboardOpen(true);
//             }
//         );
//         const keyboardDidHideListener = Keyboard.addListener(
//             'keyboardDidHide',
//             () => {
//                 setKeyboardOpen(false);
//             }
//         );

//         return () => {
//             keyboardDidShowListener.remove();
//             keyboardDidHideListener.remove();
//         };
//     }, []);



//     const validateForm = () => {
//         let newErrors = {};

//         if (!formData.email) {
//             newErrors.email = 'Email is required field';
//         }
//         // } else if (formData.email.length > 15) {
//         //     newErrors.email = 'Email cant be more than 15 characters';
//         // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
//         //     newErrors.email = 'Wrong email format';
//         // }

//         if (!formData.password) {
//             newErrors.password = 'Password is required field';
//         }

//         setErrors(newErrors);
//         return Object.keys(newErrors).length === 0;
//     };

//     const handleLogin = async () => {
//         if (validateForm()) {
//             try {
//                 const response = await CheckForUser(formData.email, formData.password);
//                 const data = await response.json();

//                 if (!response.ok) {
//                     if (response.status === 401) {
//                         setModalError(data.message || 'Wrong email or password');
//                     } else {
//                         setModalError('Something went wrong');
//                     }
//                     setShowErrorModal(true);
//                     return;
//                 }

//                 login(data.user, data.access_token);
//                 navigation.navigate('Matches');

//             } catch (error) {
//                 setModalError('Server connection error');
//                 setShowErrorModal(true);
//             }
//         }
//     };

//     const CheckForUser = async (email, password) => {
//         try {
//             const response = await fetch(`${API_URL}/auth/login`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({
//                     email: email,
//                     password: password,

//                 })
//             });
//             return response;
//         } catch (error) {
//             console.error('Error :', error);
//             throw error;
//         }
//     };

//     const animatedStyle = useAnimatedStyle(() => {
//         return {
//             transform: [{
//                 translateY: withSpring(keyboardOpen ? -100 : 0)
//             }],
//         };
//     });
//     return (
//         <View >

//             <View className={'w-full h-full bg-background'}>

//                 <Image source={require('../../assets/background.png')} className="top-0 w-full h-full" />
//                 <View className="absolute w-full h-full">
//                     <Animated.View
//                         className="flex-row justify-around w-full top-[-20px] "
//                         style={{
//                             transform: [{
//                                 translateY: keyboardOpen ? 10 : 0
//                             }]
//                         }}
//                     >
//                         <Animated.Image entering={FadeInUp.delay(0).duration(1000).springify()} style={animatedStyle} className="h-[240] w-[80] " source={require('../../assets/light.png')} />
//                         <Animated.Image entering={FadeInUp.delay(200).duration(1000).springify()} style={animatedStyle} className="h-[160] w-[65]" source={require('../../assets/light.png')} />

//                     </Animated.View >

//                     {/* Title */}
//                     {!keyboardOpen && <View className="flex items-center pt-3">
//                         <Animated.Text
//                             entering={FadeInUp.duration(1000).springify()}
//                             style={{ fontSize: 40, fontWeight: 'bold', color: 'white' }}
//                         >
//                             Login
//                         </Animated.Text>

//                     </View>
//                     }
//                     {/* title and form */}
//                     <View className={`justify-around flex-1 w-full ${keyboardOpen ? 'pt-10' : 'pt-20'} pb-10 `}>
//                         {/* form */}
//                         <View className="flex items-center mx-4 space-y-4">
//                             <Animated.View entering={FadeInDown.duration(1000).springify()} className="w-full ">
//                                 <View className='w-full p-5 bg-black/5 rounded-2xl'>
//                                     <TextInput
//                                         value={formData.email}
//                                         onChangeText={(text) => {
//                                             setFormData({ ...formData, email: text });
//                                             if (errors.email) {
//                                                 setErrors({ ...errors, email: '' });
//                                             }
//                                         }}
//                                         placeholder="Email" placeholderTextColor="gray" />
//                                 </View>
//                                 {errors.email && (
//                                     <Text className="text-sm text-red-500">{errors.email}</Text>
//                                 )}
//                             </Animated.View>
//                             <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()} className="w-full">
//                                 <TouchableOpacity onPress={() => navigation.navigate("ForgotPassword")} className="items-end w-full">
//                                     <Text className="text-primary">Forgot password?</Text>
//                                 </TouchableOpacity>

//                             </Animated.View>
//                             <Animated.View
//                                 entering={FadeInDown.delay(400).duration(1000).springify()}
//                                 style={{ width: '100%' }}
//                             >
//                                 <View style={{ flexDirection: 'row', alignItems: 'center', width: '100%', padding: 16, backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 16 }}>
//                                     <TextInput
//                                         value={formData.password}
//                                         onChangeText={(text) => {
//                                             setFormData({ ...formData, password: text });
//                                             if (errors.password) {
//                                                 setErrors({ ...errors, password: '' });
//                                             }
//                                         }}
//                                         placeholder="Password"
//                                         placeholderTextColor="gray"
//                                         secureTextEntry={!showPassword}
//                                         style={{ flex: 1 }}
//                                     />
//                                     <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={{ paddingLeft: 8 }}>
//                                         <Text style={{ fontSize: 15 }}>
//                                             {showPassword ? '👁️' : '👁️‍🗨️ '}
//                                         </Text>
//                                     </TouchableOpacity>
//                                 </View>
//                                 {errors.password && (
//                                     <Text style={{ marginTop: 4, fontSize: 14, color: 'red' }}>{errors.password}</Text>
//                                 )}
//                             </Animated.View>

//                             <Animated.View
//                                 entering={FadeInDown.delay(600).duration(1000).springify()}
//                                 style={{ width: '100%' }}
//                             >
//                                 <TouchableOpacity
//                                     onPress={handleLogin}
//                                     style={{ width: '100%', padding: 12, marginBottom: 12, backgroundColor:  themeColors.secondary , borderRadius: 16 }}
//                                 >
//                                     <Text style={{ fontSize: 20, fontWeight: 'bold', textAlign: 'center', color: 'white' }}>
//                                         Login
//                                     </Text>
//                                 </TouchableOpacity>
//                             </Animated.View>

//                             <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="flex-row justify-center">
//                                 <Text>Don't have an account? </Text>
//                                 <TouchableOpacity onPress={() => navigation.navigate('SignUp1')}>
//                                     <Text className="text-primary">SignUP
//                                     </Text>
//                                 </TouchableOpacity>
//                             </Animated.View>
//                         </View>
//                     </View>
//                 </View>

//             </View>
//             <ErrorModal
//                 showErrorModal={showErrorModal}
//                 setShowErrorModal={(value) => {
//                     console.log('setting modal visibility to:', value);
//                     setShowErrorModal(value);
//                 }}
//                 error={modalError}
//             />
//         </View>
//     )
// }