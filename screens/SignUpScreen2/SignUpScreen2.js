import { View, Image, StatusBar, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../dataConnection/AuthContext';
import { SignUpForm } from './SignUpForm';
import { handleSignup } from './authLogic';
import { LoadingOverlay } from '../components/LoadingOverlay';

export default function SignUpScreen2() {
    const navigation = useNavigation();
    const { login, isAuthenticated } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [message] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [isConfirmFocused, setIsConfirmFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [confirmPlaceholderText, setConfirmPlaceholderText] = useState('Confirm password');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;
    const confirmLabelAnim = useRef(new Animated.Value(0)).current;
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [confirmPassword, setConfirmPassword] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');

    // useEffect(() => {
    //     if (isAuthenticated) {
    //         navigation.navigate('Matches');
    //     }
    // }, [isAuthenticated]);

    useEffect(() => {
        const getEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('email');
                if (storedEmail) {
                    const email = JSON.parse(storedEmail);
                    setFormData(prev => ({ ...prev, email: email }));
                    await AsyncStorage.removeItem('email');
                }
            } catch (error) {
                console.error('Error loading email:', error);
            }
        };

        getEmail();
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
            <LoadingOverlay visible={isLoading} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View className="items-center w-full h-full ">
                    <View className="w-full h-[18%] "></View>
                    <View className="h-[23%] w-full flex justify-end items-center">
                        <Image
                            source={require('../../assets/logo1.png')}
                            className="h-full w-[59%]"
                            resizeMode="contain"
                        />
                    </View>

                    <SignUpForm
                        value={value}
                        setValue={setValue}
                        formData={formData}
                        setFormData={setFormData}
                        error={error}
                        setError={setError}
                        isFocused={isFocused}
                        setIsFocused={setIsFocused}
                        isConfirmFocused={isConfirmFocused}
                        setIsConfirmFocused={setIsConfirmFocused}
                        placeholderText={placeholderText}
                        setPlaceholderText={setPlaceholderText}
                        confirmPlaceholderText={confirmPlaceholderText}
                        setConfirmPlaceholderText={setConfirmPlaceholderText}
                        labelAnim={labelAnim}
                        confirmLabelAnim={confirmLabelAnim}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        showConfirmPassword={showConfirmPassword}
                        setShowConfirmPassword={setShowConfirmPassword}
                        confirmPassword={confirmPassword}
                        setConfirmPassword={setConfirmPassword}
                        confirmPasswordError={confirmPasswordError}
                        setConfirmPasswordError={setConfirmPasswordError}
                        handleSignup={() =>
                            handleSignup(
                                formData,
                                confirmPassword,
                                setError,
                                login,
                                navigation,
                                setIsLoading
                            )
                        }
                        message={message}
                    />
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
