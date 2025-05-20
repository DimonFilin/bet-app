import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Image,
    TouchableOpacity,
    Modal,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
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
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderText, setPlaceholderText] = useState('');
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

    const handleImageChange = uri => {
        setTempImageUri(uri);
    };

    const handleImagePress = () => {
        setIsImageModalVisible(true);
    };

    const handleFocus = () => {
        setIsFocused(true);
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
        setIsFocused(false);
    };

    const handleSave = async () => {
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            return;
        }
        try {
            setLoading(true);
            if (name.length < 3) {
                setError('Name must be at least 3 characters long');
                setLoading(false);
                return;
            }
            if (name.length > 15) {
                setError('Name must not exceed 15 characters');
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
                                    if (text.length <= 15) {
                                        setName(text);
                                    }
                                }}
                                placeholder={placeholderText}
                                error={error}
                                labelAnim={labelAnim}
                                onFocus={handleFocus}
                                onBlur={handleBlur}
                                className2="w-[85%] mb-0"
                                maxLength={15}
                            />
                            <BlueButton
                                text="Save changes"
                                onPress={handleSave}
                                classname="bg-theme-secondary border-theme-secondary w-[80%] mt-4"
                            />
                        </View>
                    </ScrollView>
                </View>

                <BottomNav currentRoute="MyAccount" />
            </KeyboardAvoidingView>
            <Spinner visible={loading} textStyle={{ color: '#FFF' }} />
        </SafeAreaView>
    );
};

export default EditAccountScreen;
