import React from 'react';
import { View, Text } from 'react-native';
import BlueButton from '../../components/BlueButton';
import { useNavigation } from '@react-navigation/native';

const AccountButtons = () => {
  const navigation = useNavigation();
  const buttons = [
    {
      icon: require('../../../assets/icons/settings.png'),
      text: 'Settings',
      onPress: () => { navigation.push('InProgress'); }
    },
    {
      icon: require('../../../assets/icons/edit.png'),
      text: 'Edit profile',
      onPress: () => { navigation.push('EditAccount'); }
    },
    {
      icon: require('../../../assets/icons/link.png'),
      text: 'Link other accounts',
      onPress: () => { navigation.push('InProgress'); }
    },
  ];

  return (
    <View className="space-y-2">
      {buttons.map((button, index) => (
        <BlueButton
          key={index}
          icon={button.icon}
          text={<Text className="text-button">{button.text}</Text>}
          onPress={button.onPress}
        />
      ))}
    </View>
  );
};

export default AccountButtons; 