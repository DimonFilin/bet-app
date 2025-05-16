import React, { useState, useRef } from 'react';
import { View, TouchableOpacity, Animated, Text } from 'react-native';
import BlueButton from '../components/BlueButton';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import AdaptiveText from '../components/AdaptiveText';
import PropTypes from 'prop-types';

const LoginForm = ({ formData, setFormData, error, setError, isLoading, onSignup, navigation }) => {
    const [value, setValue] = useState('');
    const [, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('Your password');
    const [showPassword, setShowPassword] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;

    const handleFocus = () => {
        setIsFocused(true);
        setPlaceholderText('Password');
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!value) {
            setPlaceholderText('Your password');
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
                <AnimatedTextInput
                    value={value}
                    onChangeText={text => {
                        setValue(text);
                        setFormData({ ...formData, password: text });
                        setError('');
                    }}
                    placeholder={placeholderText}
                    //error={error}
                    labelAnim={labelAnim}
                    onFocus={() =>
                        handleFocus(setIsFocused, setPlaceholderText, labelAnim, 'Password')
                    }
                    onBlur={() =>
                        handleBlur(
                            value,
                            setIsFocused,
                            setPlaceholderText,
                            labelAnim,
                            'Your password'
                        )
                    }
                    secureTextEntry={true}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    className2="w-[75%]"
                    marginBottom={0.015}
                />

                <BlueButton
                    text="Enter"
                    onPress={onSignup}
                    disabled={isLoading}
                    classname="w-[75%]"
                >
                    <AdaptiveText size="base" className2="text-center text-white">
                        Enter
                    </AdaptiveText>
                </BlueButton>
                <TouchableOpacity
                    onPress={() => {
                        navigation.navigate('ForgotPassword');
                    }}
                    className="mt-4"
                >
                    <AdaptiveText size="base" className2="text-center text-theme-primary">
                        Forget your password?
                    </AdaptiveText>
                </TouchableOpacity>
            </View>
            <View className="mx-auto w-[75%] text-center justify-center items-center">
                <Text className="mb-10 text-sm text-center b-8 text-theme-primary sm:text-base md:text-2xl">
                    {error}
                </Text>
            </View>
        </View>
    );
};

LoginForm.propTypes = {
    formData: PropTypes.object.isRequired,
    setFormData: PropTypes.func.isRequired,
    error: PropTypes.string.isRequired,
    setError: PropTypes.func.isRequired,
    isLoading: PropTypes.bool.isRequired,
    onSignup: PropTypes.func.isRequired,
    navigation: PropTypes.object.isRequired,
};
export default LoginForm;
