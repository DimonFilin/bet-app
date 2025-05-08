import React from 'react';
import { Text } from 'react-native';
import PropTypes from 'prop-types';

const sizeMap = {
  xs: 'text-xs sm:text-sm md:text-xl',
  sm: 'text-sm sm:text-base md:text-2xl',
  base: 'text-base sm:text-lg md:text-3xl',
  lg: 'text-lg sm:text-xl md:text-4xl',
  xl: 'text-xl sm:text-2xl md:text-5xl',
  '2xl': 'text-2xl sm:text-3xl md:text-6xl',
  '3xl': 'text-3xl sm:text-4xl md:text-7xl',
  '4xl': 'text-4xl sm:text-5xl md:text-8xl',
  '5xl': 'text-5xl sm:text-6xl md:text-9xl',
  '6xl': 'text-6xl sm:text-7xl md:text-9xl',
  '7xl': 'text-7xl sm:text-8xl md:text-9xl',
  '8xl': 'text-8xl sm:text-9xl md:text-9xl',
  '9xl': 'text-9xl sm:text-9xl md:text-9xl',
};

const AdaptiveText = ({ 
  children, 
  className2, 
  size, 
  responsive,
}) => {
  const sizeClasses = responsive ? sizeMap[size] : `text-${size}`;
  return (
    <Text className={`${sizeClasses} ${className2}`}>
      {children}
    </Text>
  );
};

AdaptiveText.propTypes = {
  children: PropTypes.node.isRequired,
  className2: PropTypes.string,
  size: PropTypes.string,
  responsive: PropTypes.bool,
};

AdaptiveText.defaultProps = {
  className2: '',
  size: 'base',
  responsive: true,
};

export default AdaptiveText;