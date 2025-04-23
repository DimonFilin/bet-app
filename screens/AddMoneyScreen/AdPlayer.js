import React, { useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Video } from 'expo-av';

const AdPlayer = forwardRef((props, ref) => {
  const videoRef = useRef(null);
  const [showAd, setShowAd] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleAdFinished = () => {
    setShowAd(false);
    props.onAdFinished?.();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    console.log(!isMuted);
    if (videoRef.current) {
      videoRef.current.setIsMutedAsync(!isMuted);
    }
  };

  useImperativeHandle(ref, () => ({
    playAd: () => setShowAd(true),
  }));

  return (
    <Modal visible={showAd} animationType="slide" presentationStyle="fullScreen">
      <View style={styles.container}>
        <Video
          ref={videoRef}
          source={props.source}
          style={StyleSheet.absoluteFill}
          resizeMode="cover"
          shouldPlay
          isLooping={false}
          useNativeControls={false}
          isMuted={isMuted}
          onPlaybackStatusUpdate={(status) => {
            if (status.didJustFinish) {
              handleAdFinished();
            }
          }}
        />
        <TouchableOpacity 
          style={styles.muteButton} 
          onPress={toggleMute}
        >
          <Image
            source={isMuted ? require('../../assets/icons/unmute.png') : require('../../assets/icons/mute.png')}
            style={styles.muteIcon}
          />
        </TouchableOpacity>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  muteButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
  },
  muteIcon: {
    width: 24,
    height: 24,
  },
});

export default AdPlayer;
