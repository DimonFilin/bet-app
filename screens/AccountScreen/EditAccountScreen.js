import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Image,
    TouchableOpacity,
    Modal,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Keyboard,
} from 'react-native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import BlueButton from '../components/BlueButton';
import BottomNav from '../components/BottomNav';
import Spinner from 'react-native-loading-spinner-overlay';
import handleSaveChanges from './MyAccount/handleSaveChanges';
import ImagePickerComponent from './MyAccount/ImagePickerComponent';
import { AnimatedTextInput } from '../components/AnimatedTextInput';
import { Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { checkInternetConnection } from '../../hooks/useNetworkStatus';

const EditAccountScreen = () => {
    const { user, updateUser } = useAuth();
    const navigation = useNavigation();
    const [name, setName] = useState(user?.name || '');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [tempImageUri, setTempImageUri] = useState(null);
    const [isImageModalVisible, setIsImageModalVisible] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('');
    const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
    const labelAnim = useRef(new Animated.Value(0)).current;
    const scrollViewRef = useRef(null);

    useEffect(() => {
        if (user?.id) {
            const timestamp = new Date().getTime();
            setTempImageUri(
                `https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp?t=${timestamp}`
            );
        }
    }, [user]);

    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
            setIsKeyboardVisible(true);
        });
        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
            setIsKeyboardVisible(false);
        });

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, []);

    const handleImageChange = uri => {
        setTempImageUri(uri);
    };

    const handleImagePress = () => {
        setIsImageModalVisible(true);
    };

    const handleFocus = () => {
        setPlaceholderText('Name');
        Animated.timing(labelAnim, {
            toValue: 1,
            duration: 150,
            useNativeDriver: false,
        }).start();
    };

    const handleBlur = () => {
        if (!name) {
            setPlaceholderText('');
            Animated.timing(labelAnim, {
                toValue: 0,
                duration: 150,
                useNativeDriver: false,
            }).start();
        }
    };

    const handleSave = async () => {
        setLoading(true);
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            setLoading(false);
            return;
        }
        try {
            if (name.length < 3) {
                setError('Name must be at least 3 characters long');
                setLoading(false);
                return;
            }
            if (name.length > 20) {
                setError('Name must not exceed 20 characters');
                setLoading(false);
                return;
            }
            await handleSaveChanges(
                setLoading,
                name,
                user,
                updateUser,
                tempImageUri,
                setError,
                navigation
            );
        } catch (error) {
            console.error('Error saving changes:', error);
            setError(error.message || 'Failed to save changes');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 w-full bg-theme-base">
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
            >
                <View className="flex-1">
                    <Header title="Edit account" showBackButton={true} />

                    <ScrollView
                        ref={scrollViewRef}
                        className="flex-1"
                        contentContainerStyle={{ paddingBottom: 100 }}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        <View className="items-center p-4">
                            <ImagePickerComponent
                                userId={user?.id}
                                onImageChange={handleImageChange}
                                onImagePress={handleImagePress}
                                className2="md:mt-5 mt-3 md:mb-10 mb-9"
                            />

                            <Modal
                                visible={isImageModalVisible}
                                transparent={true}
                                onRequestClose={() => setIsImageModalVisible(false)}
                            >
                                <TouchableOpacity
                                    activeOpacity={1}
                                    onPress={() => setIsImageModalVisible(false)}
                                    className="items-center justify-center flex-1 bg-black/50"
                                >
                                    <View className="w-[80%] aspect-square">
                                        <Image
                                            source={{ uri: tempImageUri }}
                                            className="w-full h-full rounded-lg"
                                        />
                                    </View>
                                </TouchableOpacity>
                            </Modal>

                            <AnimatedTextInput
                                value={name}
                                onChangeText={text => {
                                    if (text.length <= 20) {
                                        setName(text);
                                    }
                                }}
                                placeholder={placeholderText}
                                error={error}
                                labelAnim={labelAnim}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                                className2="w-[85%] mb-0"
                                maxLength={20}
                            />
                            <BlueButton
                                text="Save changes"
                                onPress={handleSave}
                                classname="bg-theme-secondary border-theme-secondary w-[80%] mt-4"
                            />
                        </View>
                    </ScrollView>
                </View>

                {!isKeyboardVisible && <BottomNav currentRoute="MyAccount" />}
            </KeyboardAvoidingView>
            <Spinner visible={loading} textStyle={{ color: '#FFF' }} />
        </SafeAreaView>
    );
};

export default EditAccountScreen;
