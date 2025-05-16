import React, { useState } from 'react';
import { View, Modal, TouchableOpacity, Image } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useAuth } from '../../dataConnection/AuthContext';
import UserProfile from './MyAccount/UserProfile';
import AccountButtons from './MyAccount/AccountButtons';
import BottomNav from '../components/BottomNav';
import BlueButton from '../components/BlueButton';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const MyAccountScreen = () => {
    const { logout, user } = useAuth();
    const navigation = useNavigation();
    const [isImageModalVisible, setIsImageModalVisible] = useState(false);
    const handleImagePress = () => {
        setIsImageModalVisible(true);
    };
    const [imageTimestamp, setImageTimestamp] = useState(Date.now());
    useFocusEffect(
        React.useCallback(() => {
            setImageTimestamp(Date.now());
        }, [])
    );

    return (
        <SafeAreaView className="flex-1 w-full bg-theme-base">
            <View className="flex-1">
                <Header title="My account" />

                <View className="flex-1 p-4">
                    <UserProfile
                        onImagePress={handleImagePress}
                        imageTimestamp={imageTimestamp}
                        maxNameLength={15}
                    />
                    <Modal
                        visible={isImageModalVisible}
                        transparent={true}
                        onRequestClose={() => setIsImageModalVisible(false)}
                    >
                        <TouchableOpacity
                            activeOpacity={1}
                            onPress={() => setIsImageModalVisible(false)}
                            className="items-center justify-center flex-1 bg-black/50"
                        >
                            <View className="w-[80%] aspect-square">
                                <Image
                                    source={{
                                        uri: `https://dimaf.edu.andarrr.co.uk/api/upload/${user?.id}.webp?timaspamp=${imageTimestamp}`,
                                    }}
                                    className="w-full h-full rounded-lg"
                                    onError={e =>
                                        console.error(
                                            'MyAccountScreen: Modal image loading error:',
                                            e.nativeEvent.error
                                        )
                                    }
                                />
                            </View>
                        </TouchableOpacity>
                    </Modal>
                    <View className="mt-4">
                        <AccountButtons />
                    </View>
                </View>

                <View className="p-4">
                    <BlueButton
                        text="Log out"
                        onPress={async () => {
                            await logout();
                            navigation.reset({
                                index: 0,
                                routes: [{ name: 'SignUp1' }],
                            });
                        }}
                        classname="bg-transparent border border-theme-secondary"
                    />
                </View>
                <View className="w-[100%] g-[10%]"></View>
            </View>

            <BottomNav currentRoute="MyAccount" />
        </SafeAreaView>
    );
};

export default MyAccountScreen;
