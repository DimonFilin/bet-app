// icons.js
import React from 'react';
import Svg, { Path } from 'react-native-svg';

export const ModalSuccess = (props) => (
  <Svg width={40} height={41} viewBox="0 0 40 41" fill="none" {...props}>
    <Path d="M20 40.4864C31.0457 40.4864 40 31.538 40 20.4996C40 9.46112 31.0457 0.512695 20 0.512695C8.9543 0.512695 0 9.46112 0 20.4996C0 31.538 8.9543 40.4864 20 40.4864Z" fill="#E04F5F"/>
    <Path d="M26.3454 29.9349L29.4385 26.8418L13.6573 11.0606L10.5642 14.1538L26.3454 29.9349Z" fill="white"/>
    <Path d="M13.6573 29.9393L29.4385 14.1582L26.3454 11.0651L10.5642 26.8462L13.6573 29.9393Z" fill="white"/>
  </Svg>
);

export const ModalError = (props) => (
  <Svg width={40} height={41} viewBox="0 0 40 41" fill="none" {...props}>
    <Path d="M20 40.4864C31.0457 40.4864 40 31.538 40 20.4996C40 9.46112 31.0457 0.512695 20 0.512695C8.9543 0.512695 0 9.46112 0 20.4996C0 31.538 8.9543 40.4864 20 40.4864Z" fill="#E04F5F"/>
    <Path d="M13 17H11V15H13V17ZM13 13H11V7H13V13Z" fill="white"/>
  </Svg>
);