import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Modal, Dimensions } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { apiImage } from '../../../dataConnection/apiImageRequests';
import PropTypes from 'prop-types';

const ImagePickerComponent = ({ userId, onImageChange, className2 = '' }) => {
    const { width: screenWidth } = Dimensions.get('window');
    const isSmallScreen = screenWidth <= 375;
    const imageSize = isSmallScreen ? screenWidth * 0.35 : screenWidth * 0.4;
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
            const exists = await apiImage.checkImageExists(id);
            setImageExists(exists);
            if (exists) {
                const imageUrl = await apiImage.getImage(id);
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
        <View className={`relative mb-10 ${className2}`}>
            <TouchableOpacity
                onPress={handleImagePick}
                className="items-center justify-center overflow-hidden rounded-full  border-2 border-[#0166FE] "
                style={{
                    height: imageSize,
                    width: imageSize,
                }}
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
                        className="rounded-full"
                        style={{
                            height: screenWidth * 0.0973,
                            width: screenWidth * 0.0973,
                        }}
                    />
                )}
            </TouchableOpacity>

            <TouchableOpacity
                onPress={handleImagePick}
                className="absolute items-center justify-center rounded-full -bottom-0 -right-0 bg-theme-secondary"
                style={{
                    height: screenWidth * 0.0973,
                    width: screenWidth * 0.0973,
                }}
            >
                <Image
                    source={require('../../../assets/icons/bold-plus.png')}
                    style={{
                        height: screenWidth * 0.0486,
                        width: screenWidth * 0.0486,
                    }}
                />
            </TouchableOpacity>

            <Modal
                visible={isModalVisible}
                transparent={true}
                onRequestClose={() => setIsModalVisible(false)}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => setIsModalVisible(false)}
                    className="items-center justify-center flex-1 bg-black/50"
                >
                    <View className="w-[80%] aspect-square">
                        <Image
                            source={{
                                uri: `${getImageUrl()}?t=${imageTimestamp}`,
                                cache: 'reload',
                            }}
                            className="w-full h-full rounded-lg"
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
        </View>
    );
};

ImagePickerComponent.propTypes = {
    userId: PropTypes.string.isRequired,
    onImageChange: PropTypes.func.isRequired,
    className2: PropTypes.string,
};

export default ImagePickerComponent;
