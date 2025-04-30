import { View, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import Spinner from 'react-native-loading-spinner-overlay';
import { apiImage } from '../../dataConnection/apiImageRequests.js';


export default function ImagePickerNew() {
    const [userId, setUserId] = useState(0);
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [imageUri, setImageUri] = useState(null);
    const [imageExists, setImageExists] = useState(false);

    useEffect(() => {
        const getUserId = async () => {
            try {
                const userData = user;
                setUserId(userData.id);

                const serverAvailable = await apiImage.checkServerAvailability();
                console.log('Сервер доступен:', serverAvailable);

                if (userData.id) {
                    await refreshImage(userData.id);
                }
            } catch (error) {
                console.error('Error loading user data:', error);
            }
        };

        getUserId();
    }, [user]);

    const requestPermissions = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
            return false;
        }
        return true;
    };

    const handleImagePick = async () => {
        try {
            const hasPermission = await requestPermissions();
            if (!hasPermission) return;

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.5,

            });

            if (!result.canceled) {
                await uploadImage(result.assets[0]);

            }
        } catch (error) {
            console.error('Error picking image:', error);

        };
    }
    const uploadImage = async (image) => {
        try {
            setLoading(true);
            await apiImage.uploadImage(userId, image);
            await refreshImage(userId);

        } catch (error) {
            console.error('Error uploading image:', error);
        } finally {
            setLoading(false);
        }
    };

    const refreshImage = async (id) => {
        try {
            const exists = await apiImage.checkImageExists(id);
            setImageExists(exists);
            if (exists) {
                const imageUrl = await apiImage.getImage(id);
                setImageUri(imageUrl);
            }
        } catch (error) {
            console.error('Error refreshing image:', error);
        }
    };

    return (
        <View className="items-center">
            <TouchableOpacity onPress={handleImagePick}>
                <View className="items-center justify-center w-32 h-32 overflow-hidden bg-gray-200 rounded-full">
                    {imageUri ? (
                        <Image
                            source={{ uri: imageUri }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    ) : (
                        <Image
                            source={require('../../assets/placeholder.png')}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    )}

                </View>
            </TouchableOpacity>
            <Spinner
                visible={loading}
                textContent={'Загрузка...'}
                textStyle={{ color: '#FFF' }}
            />

        </View>
    );
}
