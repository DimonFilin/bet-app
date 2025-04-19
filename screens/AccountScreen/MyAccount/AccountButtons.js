import React from 'react';
import { View } from 'react-native';
import BlueButton from '../../components/BlueButton';
import { useNavigation } from '@react-navigation/native';

const AccountButtons = () => {
  const navigation = useNavigation();
  const buttons = [
    {
      icon: require('../../../assets/games/settings.png'),
      text: 'Settings',
      onPress: () => { }
    },
    {
      icon: require('../../../assets/games/edit.png'),
      text: 'Edit profile',
      onPress: () => { navigation.replace('EditAccount'); }
    },
    {
      icon: require('../../../assets/games/link.png'),
      text: 'Link other accounts',
      onPress: () => { }
    },
  ];

  return (
    <View className="space-y-2">
      {buttons.map((button, index) => (
        <BlueButton
          key={index}
          icon={button.icon}
          text={button.text}
          onPress={button.onPress}
        />
      ))}
    </View>
  );
};

export default AccountButtons; 