import React, { useState, useRef } from 'react';
import { View, Text, Pressable, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BlueButton from '../components/BlueButton';
import { AnimatedTextInput } from '../components/AnimatedTextInput';

const LoginForm = ({ 
    formData, setFormData, 
    error, setError, isLoading, 
    onSignup, navigation 
}) => {
    const [value, setValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [showPassword, setShowPassword] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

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

    return (
        <View className="justify-between flex-1 w-full mx-4">
            <View className="flex items-center w-full">
                <View className="flex-row items-center w-[80%]">
                    <AnimatedTextInput
                        value={value}
                        onChangeText={(text) => {
                            setValue(text);
                            setFormData({ ...formData, password: text });
                            setError('');
                        }}
                        placeholder={placeholderText}
                        error={error}
                        labelAnim={labelAnim}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        secureTextEntry={!showPassword}
                    />
                    <Pressable 
                        onPress={() => setShowPassword(!showPassword)}
                        className="absolute z-10 right-4"
                    >
                        <Ionicons 
                            name={showPassword ? "eye-off" : "eye"} 
                            size={24} 
                            color="white" 
                        />
                    </Pressable>
                </View>

                <BlueButton
                    text="Enter"
                    onPress={onSignup}
                    disabled={isLoading}
                    classname='w-[80%]'
                />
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
    );
};

export default LoginForm; 