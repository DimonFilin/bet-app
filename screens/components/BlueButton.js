import React from 'react';
import { TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';
import AdaptiveText from './AdaptiveText';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const BlueButton = ({ icon, text, onPress, classname = ''}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex flex-row items-center justify-center w-full p-4 bg-theme-secondary rounded-full my-2  ${classname && classname}`}
    >
      {icon && <Image source={icon} className="mr-2"
      style={{
        width: screenWidth * 0.058,
        height: screenWidth * 0.058,
        marginRight: screenWidth * 0.019,
      }}
       />}
      <AdaptiveText size="base" className2="text-theme-primary">{text}</AdaptiveText>
    </TouchableOpacity>
  );
};

export default BlueButton; 