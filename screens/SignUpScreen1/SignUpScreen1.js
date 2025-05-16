import { View, Image, StatusBar, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../dataConnection/AuthContext';
import { handleSignup } from '../../dataConnection/authFunctions';
import { SignUpForm } from './SignUpForm';
import { LoadingOverlay } from '../components/LoadingOverlay';

export default function SignUpScreen1() {
    const navigation = useNavigation();
    const { isAuthenticated } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your email');
    const [isLoading, setIsLoading] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isAuthenticated) {
            navigation.navigate('Matches');
        }
    }, [isAuthenticated]);
    return (
        <LinearGradient
            className="justify-between flex-1"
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
                    <View className="flex items-center justify-end w-full h-[23%]">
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
                        placeholderText={placeholderText}
                        setPlaceholderText={setPlaceholderText}
                        labelAnim={labelAnim}
                        handleSignup={() =>
                            handleSignup(formData, setError, setMessage, setIsLoading, navigation)
                        }
                        message={message}
                        isLoading={isLoading}
                    />
                </View>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
}
