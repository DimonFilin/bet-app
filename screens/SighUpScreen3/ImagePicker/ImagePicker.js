import { View, Image, TouchableOpacity, Dimensions } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import Spinner from 'react-native-loading-spinner-overlay';
import { apiImage } from '../../../dataConnection/apiImageRequests.js';

export default function ImagePickerNew() {
    const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

    const PROFILE_SIZE = SCREEN_WIDTH * 0.35;
    const BUTTON_SIZE = SCREEN_WIDTH * 0.0973;
    const ICON_SIZE = SCREEN_WIDTH * 0.0486;
    const BORDER_WIDTH = 2;
    const [userId, setUserId] = useState(0);
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [imageUri, setImageUri] = useState(null);
    const [, setImageExists] = useState(false);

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

    const uploadImage = async image => {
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

    const refreshImage = async id => {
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
        <View
            className="items-center justify-center"
            style={{ marginVertical: SCREEN_HEIGHT * 0.03 }}
        >
            <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />

            <TouchableOpacity
                onPress={handleImagePick}
                className="items-center justify-center relative border-[#0166FE]"
                style={{
                    width: PROFILE_SIZE,
                    height: PROFILE_SIZE,
                    borderRadius: PROFILE_SIZE / 2,
                    borderWidth: BORDER_WIDTH,
                }}
            >
                {imageUri ? (
                    <Image
                        source={{ uri: imageUri }}
                        className="w-full h-full rounded-full"
                        style={{
                            borderRadius: PROFILE_SIZE / 2,
                        }}
                        resizeMode="cover"
                    />
                ) : (
                    <Image
                        source={require('../../../assets/icons/camera.png')}
                        style={{
                            width: PROFILE_SIZE / 2,
                            height: PROFILE_SIZE / 2,
                        }}
                    />
                )}

                <View
                    className="absolute bottom-0 right-0 bg-[#0166FE] items-center justify-center border-[#0166FE]"
                    style={{
                        width: BUTTON_SIZE,
                        height: BUTTON_SIZE,
                        borderRadius: BUTTON_SIZE / 2,
                        borderWidth: BORDER_WIDTH,
                    }}
                >
                    <Image
                        source={require('../../../assets/icons/bold-plus.png')}
                        style={{
                            width: ICON_SIZE,
                            height: ICON_SIZE,
                            tintColor: 'white',
                        }}
                    />
                </View>
            </TouchableOpacity>
        </View>
    );
}
