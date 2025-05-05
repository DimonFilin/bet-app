import React from 'react';
import { Text } from 'react-native';

const sizeMap = {
  xs: 'text-xs md:text-sm lg:text-base xl:text-lg',
  sm: 'text-sm md:text-base lg:text-lg xl:text-xl',
  base: 'text-base md:text-lg lg:text-xl xl:text-2xl',
  lg: 'text-lg md:text-xl lg:text-2xl xl:text-3xl',
  xl: 'text-xl md:text-2xl lg:text-3xl xl:text-4xl',
  '2xl': 'text-2xl md:text-3xl lg:text-4xl xl:text-5xl',
  '3xl': 'text-3xl md:text-4xl lg:text-5xl xl:text-6xl',
  '4xl': 'text-4xl md:text-5xl lg:text-6xl xl:text-7xl',
  '5xl': 'text-5xl md:text-6xl lg:text-7xl xl:text-8xl',
  '6xl': 'text-6xl md:text-7xl lg:text-8xl xl:text-9xl',
  '7xl': 'text-7xl md:text-8xl lg:text-9xl xl:text-9xl',
  '8xl': 'text-8xl md:text-9xl lg:text-9xl xl:text-9xl',
  '9xl': 'text-9xl md:text-9xl lg:text-9xl xl:text-9xl',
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