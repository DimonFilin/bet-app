import React, { useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { View, Modal, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Video } from 'expo-av';
import PropTypes from 'prop-types';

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
        if (videoRef.current) {
            videoRef.current.setIsMutedAsync(!isMuted);
        }
    };

    useImperativeHandle(ref, () => ({
        playAd: () => setShowAd(true),
    }));

    return (
        <Modal visible={showAd} animationType="slide" presentationStyle="fullScreen">
            <View className="flex-1">
                <Video
                    ref={videoRef}
                    source={props.source}
                    style={StyleSheet.absoluteFill}
                    resizeMode="cover"
                    shouldPlay
                    isLooping={false}
                    useNativeControls={false}
                    isMuted={isMuted}
                    onPlaybackStatusUpdate={status => {
                        if (status.didJustFinish) {
                            handleAdFinished();
                        }
                    }}
                />
                <TouchableOpacity
                    className="absolute bottom-5 left-5 p-[10px] bg-[rgba(0,0,0,0.5)] rounded-full"
                    onPress={toggleMute}
                >
                    <Image
                        source={
                            isMuted
                                ? require('../../assets/icons/unmute.png')
                                : require('../../assets/icons/mute.png')
                        }
                        className="w-6 h-6"
                    />
                </TouchableOpacity>
            </View>
        </Modal>
    );
});

AdPlayer.displayName = 'AdPlayer';

AdPlayer.propTypes = {
    source: PropTypes.string.isRequired,
    onAdFinished: PropTypes.func,
};

AdPlayer.defaultProps = {
    onAdFinished: () => {},
};

export default AdPlayer;
