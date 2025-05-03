import React from 'react';
import { Text } from 'react-native';

const sizeMap = {
  xs: 'text-xs md:text-sm lg:text-base',
  sm: 'text-sm md:text-base lg:text-lg',
  base: 'text-base md:text-lg lg:text-xl',
  lg: 'text-lg md:text-xl lg:text-2xl',
  xl: 'text-xl md:text-2xl lg:text-3xl',
  '2xl': 'text-2xl md:text-3xl lg:text-4xl',
  '3xl': 'text-3xl md:text-4xl lg:text-5xl',
  '4xl': 'text-4xl md:text-5xl lg:text-6xl',
  '5xl': 'text-5xl md:text-6xl lg:text-6xl',
  '6xl': 'text-6xl md:text-6xl lg:text-6xl',
};

const AdaptiveText = ({ 
  children, 
  className2, 
  size = 'base', 
  responsive = true,
}) => {
  const sizeClasses = responsive ? sizeMap[size] : `text-${size}`;
  return (
    <Text className={`${sizeClasses} ${className2}`}>
      {children}
    </Text>
  );
};

export default AdaptiveText;