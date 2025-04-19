import React from 'react';
import { TouchableOpacity, Text, Image} from 'react-native';

const BlueButton = ({ icon, text, onPress, classname = ''}) => {
  console.log(classname);
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`flex flex-row items-center justify-center w-full p-4 bg-theme-secondary rounded-full my-2  ${classname && classname}`}
    >
      {icon && <Image source={icon} className="w-6 h-6 mr-2" />}
      <Text className="text-white ">{text}</Text>
    </TouchableOpacity>
  );
};

export default BlueButton; 