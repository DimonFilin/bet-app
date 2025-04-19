import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useAuth } from '../../../dataConnection/AuthContext';
import { useFocusEffect } from '@react-navigation/native';

const UserProfile = () => {
  const { user } = useAuth();
  const [imageTimestamp, setImageTimestamp] = useState(Date.now());

  useFocusEffect(
    React.useCallback(() => {
      setImageTimestamp(Date.now());
    }, [])
  );

  return (
    <View className="items-center p-4">
      <Image
        source={{ 
          uri: `https://dimaf.edu.andarrr.co.uk/api/upload/${user?.id}.webp?t=${imageTimestamp}`,
          cache: 'reload'
        }}
        className="w-24 h-24 rounded-full"
      />
      <Text className="mt-2 text-xl font-bold text-white">{user?.name}</Text>
      <Text className="text-gray-400">{user?.email}</Text>
    </View>
  );
};

export default UserProfile; 