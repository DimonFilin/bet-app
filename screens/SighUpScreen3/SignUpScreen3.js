import { View, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../dataConnection/AuthContext.js';
import ImagePickerNew from './ImagePicker/ImagePicker.js';
import SignUpForm from './SignUpForm';
import { validateForm, checkForUserAndImage } from './authSignUp3Functions.js';
import { LoadingOverlay } from '../components/LoadingOverlay.js';
import AdaptiveText from '../components/AdaptiveText.js';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';
export default function SignUpScreen3() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        id: 0,
    });
    const [userId, setUserId] = useState(0);
    const { updateUser, user, token } = useAuth();
    const [error, setError] = useState('');
    const [message] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const getUserData = async () => {
            try {
                const userData = user;
                if (userData && userData.id) {
                    setUserId(userData.id);
                    setFormData({ ...userData });
                } else {
                    setTimeout(() => {
                        if (user && user.id) {
                            setUserId(user.id);
                            setFormData({ ...user });
                        }
                    }, 500);
                }
            } catch (error) {
                console.error('Error loading user data:', error);
                setError('Failed to load user data');
            }
        };

        getUserData();
    }, [user]);

    const handleSignup = async () => {
        if (validateForm(formData, setError)) {
            setIsLoading(true);
            const hasInternet = await checkInternetConnection();
            if (!hasInternet) {
                setError(
                    'No internet connection. Please, check your internet connection and try again'
                );
                setIsLoading(false);
                return;
            }
            try {
                await checkForUserAndImage(
                    formData.email,
                    formData.password,
                    formData.name,
                    formData.id,
                    token,
                    setError,
                    navigation,
                    updateUser
                );
            } catch (error) {
                console.error('Signup error:', error);
                setError(error.message || 'Something went wrong. Please try again');
            } finally {
                setIsLoading(false);
            }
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
            <LoadingOverlay visible={isLoading} />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View className="items-center w-full h-full ">
                    <AdaptiveText
                        size="3xl"
                        className2="text-theme-primary text-center mt-[20%] mb-[0%] font-semibold"
                    >
                        Let&apos;s get started
                    </AdaptiveText>
                    <ImagePickerNew userId={userId} isSignUp={true} className="my-[15%]" />

                    <SignUpForm
                        formData={formData}
                        setFormData={setFormData}
                        handleSignup={handleSignup}
                        error={error}
                        message={message}
                    />
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
