import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, Modal } from 'react-native';
import { Icon } from 'react-native-elements';
import * as ImagePicker from 'expo-image-picker';
import { api } from '../../../dataConnection/apiRequests';

const ImagePickerComponent = ({ userId, onImageChange, onImagePress }) => {
  const [loading, setLoading] = useState(false);
  const [currentImageUri, setCurrentImageUri] = useState(null);
  const [tempImageUri, setTempImageUri] = useState(null);
  const [imageExists, setImageExists] = useState(false);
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

  const refreshImage = async (id) => {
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

  const handleMainImagePress = () => {
    if (onImagePress) {
      onImagePress();
    } else {
      setIsModalVisible(true);
    }
  };

  const getImageUri = () => {
    return tempImageUri || currentImageUri;
  };

  return (
    <View className="relative mb-10">
      <TouchableOpacity
        onPress={handleImagePick}
        className="w-32 h-32 overflow-hidden rounded-full"
      >
        {getImageUri() ? (
          <Image 
            source={{ 
              uri: `${getImageUri()}?t=${imageTimestamp}`,
              cache: 'reload'
            }} 
            className="w-full h-full"
          />
        ) : (
          <View className="items-center justify-center w-full h-full bg-gray-200">
            <Icon name="camera" size={40} color="#000" />
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={handleImagePick}
        className="absolute items-center justify-center w-8 h-8 rounded-full -bottom-0 -right-0 bg-theme-secondary"
      >
        <Icon name="add" size={20} color="white" />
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
                uri: `${getImageUri()}?t=${imageTimestamp}`,
                cache: 'reload'
              }}
              className="w-full h-full rounded-lg"
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default ImagePickerComponent;
