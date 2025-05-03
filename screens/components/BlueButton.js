import React from 'react';
import { TouchableOpacity, Text, Image} from 'react-native';
import AdaptiveText from './AdaptiveText';

const BlueButton = ({ icon, text, onPress, classname = ''}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex flex-row items-center justify-center w-full p-4 bg-theme-secondary rounded-full my-2  ${classname && classname}`}
    >
      {icon && <Image source={icon} className="w-6 h-6 mr-2" />}
      <AdaptiveText size="base" className2="text-theme-primary">{text}</AdaptiveText>
    </TouchableOpacity>
  );
};

export default BlueButton; 