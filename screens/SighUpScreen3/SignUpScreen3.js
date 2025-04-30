import { View, Text, StatusBar, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../dataConnection/AuthContext.js';
// import UniversalImagePicker from '../components/ImagePicker/ImagePicker.js';
import ImagePickerNew from './ImagePicker/ImagePicker.js';
import SignUpForm from './SignUpForm';
import { validateForm, checkForUserAndImage } from './authSignUp3Functions.js';
import { LoadingOverlay } from '../components/LoadingOverlay.js';

export default function SignUpScreen3() {
    const navigation = useNavigation();
    const route = useRoute();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        id: 0,
    });
    const [userId, setUserId] = useState(0);
    const { updateUser, user, login, token} = useAuth();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const getUserData = async () => {
            try {
                const userData = user;
                if (userData && userData.id) {
                    setUserId(userData.id);
                    setFormData({ ...userData });
                } else {
                    console.log("User data not available yet, waiting...");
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
                setError(error.message || "Something went wrong. Please try again");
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
                    <Text className='text-theme-primary text-center text-[30px] mt-[20%] mb-[0%] font-semibold'>Let's get started</Text>
                    <ImagePickerNew 
                        userId={userId}
                        isSignUp={true}
                        className="my-[15%]"
                    />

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
