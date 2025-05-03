import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { Button } from 'react-native-paper';
import AdaptiveText from './AdaptiveText';

export const NetworkStatus = () => {
  const { isConnected, isLoading } = useNetworkStatus();

  if (isLoading) {
    return null;
  }

  if (!isConnected) {
    return (
      <View style={styles.container}>
        <AdaptiveText size="base" className2="text-white">No internet connection</AdaptiveText>
        <Button 
          mode="contained" 
          onPress={() => {
            if (Platform.OS === 'web') {
              window.location.reload();
            } else {
              return;
            }
          }}
          style={styles.button}
        >
          Refresh
        </Button>
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ff4444',
    padding: 10,
    alignItems: 'center',
    zIndex: 1000,
  },
  text: {
    color: 'white',
    fontSize: 16,
  },
  button: {
    marginTop: 10,
  },
}); 