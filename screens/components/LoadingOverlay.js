import React from 'react';
import { View, Text, ActivityIndicator, Modal } from 'react-native';

export const LoadingOverlay = ({ visible }) => {
    if (!visible) return null;

    return (
        <Modal
            transparent={true}
            visible={visible}
            animationType="fade"
        >
            <View className="items-center justify-center flex-1 bg-black/50">
                <View className="items-center p-6 rounded-lg">
                    <ActivityIndicator size="large" color="white" />
                    <Text className="text-body">Loading...</Text>
                </View>
            </View>
        </Modal>
    );
}; 