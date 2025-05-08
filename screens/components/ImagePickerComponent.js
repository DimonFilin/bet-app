import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { api } from '../../dataConnection/apiRequests';
import ImagePickerModal from '../AccountScreen/MyAccount/ImagePickerComponent';
import PropTypes from 'prop-types';

const ImagePickerComponent = ({ userId, onImageChange }) => {
    const [currentImageUri, setCurrentImageUri] = useState(null);
    const [tempImageUri, setTempImageUri] = useState(null);
    const [, setImageExists] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [imageTimestamp, setImageTimestamp] = useState(Date.now());

    useEffect(() => {
        if (userId) {
            refreshImage(userId);
        }
    }, [userId]);

    const requestPermissions = async () => {
        try {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            return status === 'granted';
        } catch (err) {
            console.warn(err);
            return false;
        }
    };

    const handleImagePick = async () => {
        const permissionGranted = await requestPermissions();

        if (permissionGranted) {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });
            if (!result.canceled) {
                const selectedImage = result.assets[0];
                setTempImageUri(selectedImage.uri);
                onImageChange(selectedImage.uri);
                setImageTimestamp(Date.now());
            }
        }
    };

    const refreshImage = async id => {
        try {
            const exists = await api.checkImageExists(id);
            setImageExists(exists);
            if (exists) {
                const imageUrl = await api.getImage(id);
                setCurrentImageUri(imageUrl);
                setTempImageUri(imageUrl);
                setImageTimestamp(Date.now());
            }
        } catch (error) {
            console.error('Error in image refreshing:', error);
        }
    };
    const getImageUrl = () => {
        return tempImageUri || currentImageUri;
    };

    return (
        <View className="relative mb-10">
            <TouchableOpacity
                onPress={handleImagePick}
                className="items-center justify-center w-32 h-32 overflow-hidden rounded-full  border-2 border-[#0166FE] "
            >
                {getImageUrl() ? (
                    <Image
                        source={{
                            uri: `${getImageUrl()}?t=${imageTimestamp}`,
                            cache: 'reload',
                        }}
                        className="w-full h-full"
                    />
                ) : (
                    <Image
                        source={require('../../../assets/icons/camera.png')}
                        className="w-10 h-10 rounded-full "
                    />
                )}
            </TouchableOpacity>

            <TouchableOpacity
                onPress={handleImagePick}
                className="absolute items-center justify-center w-[40px] h-[40px] rounded-full -bottom-0 -right-0 bg-theme-secondary"
            >
                <Image
                    source={require('../../../assets/icons/bold-plus.png')}
                    className="w-[20px] h-[20px]"
                />
            </TouchableOpacity>
            <ImagePickerModal
                isVisible={isModalVisible}
                onClose={() => setIsModalVisible(false)}
                imageUrl={getImageUrl()}
                imageTimestamp={imageTimestamp}
            />
        </View>
    );
};

ImagePickerComponent.propTypes = {
    userId: PropTypes.number.isRequired,
    onImageChange: PropTypes.func.isRequired,
};

export default ImagePickerComponent;
