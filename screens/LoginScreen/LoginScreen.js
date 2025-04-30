import { View, Image, StatusBar, KeyboardAvoidingView, Platform, Animated} from 'react-native';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../dataConnection/AuthContext';
import LoginForm from './LoginForm';
import { handleSignup } from './authLoginService';
import { LoadingOverlay } from '../components/LoadingOverlay';

export default function LoginScreen() {
    const navigation = useNavigation();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const { login } = useAuth();
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const getEmail = async () => {
            try {
                const storedEmail = await AsyncStorage.getItem('email');
                if (storedEmail) {
                    const email = JSON.parse(storedEmail);
                    setFormData(prev => ({ ...prev, email: email }));
                }
            } catch (error) {
                console.error('Error loading email:', error);
            }
        };

        getEmail();
    }, []);

    const onSignup = async () => {
        setIsLoading(true);
        try {
            await handleSignup(formData, login, navigation, setError, setIsLoading);
        } finally {
            setIsLoading(false);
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
                    <View className="w-full h-[20%] " />
                    <View className='h-[20%] w-full flex justify-утв items-center'>
                        <Image
                            source={require('../../assets/logo1.png')}
                            className="w-[80%] h-full "
                            resizeMode="contain"
                        />
                    </View>

                    <LoginForm
                        formData={formData}
                        setFormData={setFormData}
                        error={error}
                        setError={setError}
                        isLoading={isLoading}
                        onSignup={onSignup}
                        navigation={navigation}
                    />
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}