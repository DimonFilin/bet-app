import React from 'react';
import { Modal, View } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import PropTypes from 'prop-types';

function CustomModal({ showModal, setShowModal, successBet }) {
    const navigation = useNavigation();
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={showModal}
            onRequestClose={() => setShowModal(false)}>
            <View className="items-center justify-center flex-1 bg-black/50">
                <View className="bg-white rounded-xl p-6 m-4 w-[80%] items-center">
                    <View className="p-4 mb-4 bg-green-100 rounded-full">
                        <Text className="text-xl text-green-600">✓</Text>
                    </View>
                    
                    <Text className="mb-2 text-xl font-bold text-center">
                        Bet Placed Successfully!
                    </Text>
                    
                    <Text className="mb-4 text-center text-gray-600">
                        You bet ${successBet?.amount} on {successBet?.team}
                    </Text>
                    
                    <View className="flex-row gap-2">
                        <Button
                            mode="contained"
                            onPress={() => {
                                setShowModal(false);
                                navigation.replace('Bets');
                            }}
                            className="bg-primary"
                        >
                            View My Bets
                        </Button>
                        
                        <Button
                            mode="outlined"
                            onPress={() => setShowModal(false)}
                            className="border-primary"
                        >
                            Close
                        </Button>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

CustomModal.propTypes = {
    showModal: PropTypes.bool.isRequired,
    setShowModal: PropTypes.func.isRequired,
    successBet: PropTypes.object.isRequired,
};

CustomModal.defaultProps = {
    successBet: {},
};

export default CustomModal;
