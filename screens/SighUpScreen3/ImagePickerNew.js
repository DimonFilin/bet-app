import { View, Text, Image, TouchableOpacity} from 'react-native'
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../dataConnection/AuthContext.js';
import * as ImagePicker from 'expo-image-picker';
import Spinner from 'react-native-loading-spinner-overlay';
import { Icon } from 'react-native-elements';
import { api } from '../../dataConnection/apiRequests.js';

export default function SignUpScreen3() {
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
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />

            <TouchableOpacity
                onPress={handleImagePick}
                style={{
                    width: 150,
                    height: 150,
                    borderRadius: 75,
                    backgroundColor: '#e5e5e5',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                }}
            >
                {imageUri ? (
                    <Image source={{ uri: imageUri }} style={{ width: '100%', height: '100%', borderRadius: 75 }} />
                ) : (
                    <Icon name="camera" size={40} color="#000" />
                )}

                <View
                    style={{
                        position: 'absolute',
                        bottom: 10,
                        right: 10,
                        backgroundColor: 'blue',
                        width: 40,
                        height: 40,
                        borderRadius: 20,
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}
                >
                    <Icon name="add" size={20} color="white" />
                </View>
            </TouchableOpacity>

        </View>
    );
}
