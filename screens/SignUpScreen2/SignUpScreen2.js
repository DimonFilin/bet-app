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
import { Ionicons } from '@expo/vector-icons';

export default function SignUpScreen2() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <View className="flex-1 bg-black">
            {/* Existing code... */}

            {/* Password Input */}
            <View className="mb-4">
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
                    <View className="flex-row items-center">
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
                                flex: 1,
                            }}
                            className="text-white"
                            secureTextEntry={!showPassword}
                        />
                        <Pressable 
                            onPress={() => setShowPassword(!showPassword)}
                            className="mr-4"
                        >
                            <Ionicons 
                                name={showPassword ? "eye-off" : "eye"} 
                                size={24} 
                                color="white" 
                            />
                        </Pressable>
                    </View>
                </View>
                {error ? (
                    <Text className="text-red-500 text-sm mb-2">{error}</Text>
                ) : null}
            </View>

            {/* Confirm Password Input */}
            <View className="mb-4">
                <View className={`px-0 py-0 mb-4 border ${confirmPasswordError ? 'border-red-500' : 'border-white/30'} rounded-[36px] w-[80vw] bg-black/10`}>
                    <Animated.Text
                        style={{
                            position: 'absolute',
                            left: 20,
                            top: confirmLabelTop,
                            fontSize: confirmLabelFontSize,
                            color: confirmPasswordError ? 'red' : 'white',
                            backgroundColor: 'black',
                            paddingHorizontal: 4,
                            zIndex: 1,
                        }}
                    >
                        Подтвердите пароль
                    </Animated.Text>

                    <View className="flex-row items-center">
                        <TextInput
                            value={confirmPassword}
                            onChangeText={(text) => {
                                setConfirmPassword(text);
                                setConfirmPasswordError('');
                            }}
                            onFocus={handleConfirmFocus}
                            onBlur={handleConfirmBlur}
                            placeholder={isConfirmFocused ? '' : ''}
                            placeholderTextColor="gray"
                            style={{
                                height: 60,
                                borderRadius: 50,
                                paddingHorizontal: 20,
                                backgroundColor: 'transparent',
                                color: 'white',
                                fontSize: 16,
                                borderWidth: 0,
                                flex: 1,
                            }}
                            className="text-white"
                            secureTextEntry={!showConfirmPassword}
                        />
                        <Pressable 
                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="mr-4"
                        >
                            <Ionicons 
                                name={showConfirmPassword ? "eye-off" : "eye"} 
                                size={24} 
                                color="white" 
                            />
                        </Pressable>
                    </View>
                </View>
                {confirmPasswordError ? (
                    <Text className="text-red-500 text-sm mb-2">{confirmPasswordError}</Text>
                ) : null}
            </View>
        </View>
    );
} 