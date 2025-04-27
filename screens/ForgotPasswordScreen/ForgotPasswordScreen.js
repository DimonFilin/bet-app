import { View, Text, StatusBar, KeyboardAvoidingView, Platform, Image } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import ForgotPasswordForm from './ForgotPasswordForm';

export default function ForgotPasswordScreen() {
    const navigation = useNavigation();
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [formData, setFormData] = useState({
        email: ''
    });
    const [message, setMessage] = useState('');

    return (
        <LinearGradient
            className="justify-between flex-1 w-full h-full"
            colors={['#00254F', '#090C0C']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ flex: 1 }}
        >
            <StatusBar style="light" />
                <View className="items-center w-full h-full ">
                    <View className="w-full h-[20%] "></View>
                    <View className='h-[20%] w-full flex justify-утв items-center'>
                        <Image
                            source={require('../../assets/logo1.png')}
                            className="w-[80%] h-full "
                            resizeMode="contain"
                        />
                    </View>

                    <ForgotPasswordForm
                        formData={formData}
                        setFormData={setFormData}
                        error={error}
                        setError={setError}
                        successMessage={successMessage}
                        setSuccessMessage={setSuccessMessage}
                        message={message}
                        navigation={navigation}
                    />
                </View>
        </LinearGradient>
    );
}