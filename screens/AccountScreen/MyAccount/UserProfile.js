import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useAuth } from '../../../dataConnection/AuthContext';

const UserProfile = ({ onImagePress, imageTimestamp }) => {
  const { user } = useAuth();
  

  return (
    <View className="items-center p-4">
      <TouchableOpacity
      onPress={onImagePress}>
      <Image
        source={{ 
          uri: `https://dimaf.edu.andarrr.co.uk/api/upload/${user?.id}.webp?t=${imageTimestamp}`,
          cache: 'reload'
        }}
        className="w-24 h-24 rounded-full"
      />
      </TouchableOpacity>
      <Text className="mt-2 text-xl font-bold text-white">{user?.name}</Text>
      <Text className="text-gray-400">{user?.email}</Text>
    </View>
  );
};

export default UserProfile; 