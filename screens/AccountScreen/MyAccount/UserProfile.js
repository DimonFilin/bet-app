import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../../dataConnection/AuthContext';
import { api } from '../../../dataConnection/apiRequests';


const UserProfile = ({ onImagePress, imageTimestamp }) => {
  const { user } = useAuth();
  const [imageUrl, setImageUrl] = useState(false);
  useEffect(() => {
    async function fetchImage() {
      const imageExists = await api.checkImageExists(user?.id);
      setImageUrl(imageExists);
    }
    fetchImage();
  }, []);

  return (
    <View className="items-center p-4">
      <TouchableOpacity
        className='rounded-full items-center justify-center relative border-2 border-[#0166FE] w-24 h-24'

        onPress={onImagePress}>
        {imageUrl ? (
          <Image
            source={{
              uri: `https://dimaf.edu.andarrr.co.uk/api/upload/${user?.id}.webp?t=${imageTimestamp}`,
              cache: 'reload'
            }}
            className="w-24 h-24 rounded-full"
          />
        ) : (
          <Image
            source={require('../../../assets/games/camera.png')}
            className='w-8 h-8 rounded-full '
          />
        )}
      </TouchableOpacity>
      <Text className="mt-2 text-xl font-bold text-white">{user?.name}</Text>
      <Text className="text-gray-400">{user?.email}</Text>
    </View>
  );
};

export default UserProfile; 