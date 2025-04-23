import { View, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import Spinner from 'react-native-loading-spinner-overlay';
import { Icon } from 'react-native-elements';
import { api } from '../../dataConnection/apiRequests.js';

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

                const serverAvailable = await api.checkServerAvailability();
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
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status === 'granted') {
                console.log('Permission granted');
                return true;
            } else {
                console.log('Permission denied');
                return false;
            }
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    const handleImagePick = async () => {
        console.log("Gallery");

        const permissionGranted = await requestPermissions();

        if (permissionGranted) {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            if (result.cancelled) {
                console.log('User cancelled image picker');
            } else {
                const selectedImage = result.assets[0];
                setImageUri(selectedImage.uri);
                uploadImage(selectedImage);
            }
        }
    };

    const uploadImage = async (image) => {
        setLoading(true);

        try {
            try {
                await api.uploadImage(userId, image);
            } catch (fetchError) {
            }

            setImageExists(true);

            setTimeout(async () => {
                await refreshImage(userId);
            }, 1000);

            setLoading(false);
        } catch (error) {
            console.error('Error in file uploading:', error);
            console.error('Error:', JSON.stringify(error, null, 2));
            setLoading(false);
            console.error(`Error Cant load image: ${error.message || 'Unknown error'}`);
        }
    };

    const refreshImage = async (id) => {
        try {
            const exists = await api.checkImageExists(id);
            setImageExists(exists);
            if (exists) {
                const imageUrl = await api.getImage(id);
                setImageUri(imageUrl);
            }
        } catch (error) {
            console.error('Error in immage uploading:', error);
        }
    };

    return (
        <View className='items-center justify-center my-[15%]'>
            <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />

            <TouchableOpacity
                onPress={handleImagePick}
                className='w-[150px] h-[150px] rounded-full items-center justify-center relative border-2 border-[#0166FE]'
            >
                {imageUri ? (
                    <Image 
                        source={{ uri: imageUri }} 
                        className='w-full h-full rounded-full'
                    />
                ) : (
                    <Image 
                        source={require('../../assets/icons/camera.png')}
                        className='w-1/2 rounded-full h-1/2'
                    />
                )}

                <View className='absolute bottom-0 right-0 w-[50px] h-[50px] rounded-full bg-[#0166FE] items-center justify-center border-2 border-[#0166FE]'>
                    <Image
                        source={require('../../assets/icons/bold-plus.png')}
                        className='w-[25px] h-[25px]'
                        style={{ tintColor: 'white' }}
                    />
                </View>
            </TouchableOpacity>

        </View>
    );
}
