import { Modal, View, Dimensions, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { useEffect } from 'react';
export default function ErrorModal({ showErrorModal, setShowErrorModal, error }) {
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height;

    const handleClose = () => {
        console.log('close');
        setShowErrorModal(false);
    };
    useEffect(() => {
        console.log('Modal visibility changed:', showErrorModal);
    }, [showErrorModal]);

    if (!showErrorModal) return null;


    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showErrorModal}
            onRequestClose={handleClose}
            statusBarTranslucent={true}
        >
            <TouchableOpacity
                onPress={handleClose}>
                <View
                    className="items-center justify-center flex-1 bg-black/50 "
                    style={{
                        width: screenWidth,
                        height: screenHeight,
                        position: 'absolute',
                        top: 0,
                        left: 0
                    }}
                >
                    <View className="bg-white rounded-xl p-6 m-4 w-[80%] items-center">
                        <View className="p-4 mb-4 bg-red-100 rounded-full">
                            <Text style={{ fontSize: 24, color: '#dc2626' }}>✕</Text>
                        </View>

                        <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>
                            Error
                        </Text>

                        <Text className="mb-4 text-center text-gray-600">
                            {error ? error : 'Unknown error'}
                        </Text>

                        <TouchableOpacity
                            onPress={handleClose}
                            className="px-8 py-2 bg-primary rounded-xl"
                        >
                            <Text className="text-lg font-semibold text-white">
                                OK
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Modal>
    );
}