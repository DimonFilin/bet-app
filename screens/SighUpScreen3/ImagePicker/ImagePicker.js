import { View, Image, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import Spinner from 'react-native-loading-spinner-overlay';
import { apiImage } from '../../../dataConnection/apiImageRequests.js';

export default function ImagePickerNew() {
    const [userId, setUserId] = useState(0);
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [imageUri, setImageUri] = useState(null);
    const [imageExists, setImageExists] = useState(false);

    useEffect(() => {
        const loadInitialImage = async () => {
            try {
                if (user && user.id) {
                    setUserId(user.id);
                    await refreshImage(user.id);
                }

            } catch (error) {
                console.error('Error intiial image:', error);
            }
        };

        loadInitialImage();
    }, [user]);

    const requestPermissions = async () => {
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
                alert('For image upload, you need permission to access the gallery');
                return false;
            }
            return true;

        } catch (err) {
            console.warn(err);
            return false;
        }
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
        }

    };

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
            } else {
                setImageUri(null);
            }
        } catch (error) {
            console.error('Error refreshing image:', error);
            setImageUri(null);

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
                         resizeMode="cover"
                    />
                ) : (
                    <Image
                        source={require('../../../assets/icons/camera.png')}
                        className='w-1/2 rounded-full h-1/2'
                    />
                )}

                <View className='absolute bottom-0 right-0 w-[50px] h-[50px] rounded-full bg-[#0166FE] items-center justify-center border-2 border-[#0166FE]'>
                    <Image
                        source={require('../../../assets/icons/bold-plus.png')}
                        className='w-[25px] h-[25px]'
                        style={{ tintColor: 'white' }}
                    />
                </View>
            </TouchableOpacity>
        </View>
    );
}
