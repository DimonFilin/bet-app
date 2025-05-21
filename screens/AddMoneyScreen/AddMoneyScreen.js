import AdPlayer from './AdPlayer';
import React, { useState, useRef } from 'react';
import { View, Image, ActivityIndicator, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import BlueButton from '../components/BlueButton';
import { AnimatedCoin, createCoins } from './Animations';
import Rays from './Rays';
import { api } from '../../dataConnection/apiRequests';
import { useAuth } from './../../dataConnection/AuthContext';
import InfoModal from '../components/CustomModals';
import AdaptiveText from '../components/AdaptiveText';

const AddMoneyScreen = () => {
    const { user, updateUser } = useAuth();
    const adRef = useRef();
    const [isLoading, setIsLoading] = useState(false);
    const [coins, setCoins] = useState([]);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const { height: SCREEN_HEIGHT } = Dimensions.get('window');

    const handleStartAd = () => {
        adRef.current?.playAd();
    };

    const handleAfterAd = async () => {
        setIsLoading(true);
        try {
            const coinCount = Math.floor(Math.random() * 50) + 10;
            const response = await api.put(`/user/user/${user.id}/add-money`, { sum: 1000 });
            if (response) {
                updateUser(response);
            }

            setTimeout(() => {
                setCoins(createCoins(coinCount));
            }, 1000);

            setTimeout(() => {
                setCoins([]);
            }, 5000);
        } catch (error) {
            console.error('Error adding money:', error);
            setErrorMessage(error.message || 'Network request failed');
            setShowErrorModal(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
            <AdPlayer
                ref={adRef}
                onAdFinished={handleAfterAd}
                source={require('../../assets/advert_video.mp4')}
            />
            <Header title="Add Money" showBackButton={true} />

            <View className="items-center justify-start flex-1 px-4 mt-[5.9%]">
                <View className="w-full px-8 py-3 bg-theme-accent rounded-2xl ">
                    <AdaptiveText
                        size="2xl"
                        className2="mb-4 font-bold text-center text-theme-primary"
                    >
                        Not enough coins. Get coins for free
                    </AdaptiveText>
                    <View className="relative items-center mt-8 mb-[24px]">
                        <View className="relative w-[32%] h-[100px]">
                            <Rays width={120} height={120} />
                            <Image
                                source={require('../../assets/icons/coins-lg.png')}
                                className="w-[100px] h-[100px]"
                                resizeMode="contain"
                            />
                        </View>
                        <AdaptiveText
                            size="3xl"
                            className2="mt-4 font-bold text-theme-primary text-yellow-500"
                        >
                            1 000 gg
                        </AdaptiveText>
                    </View>
                    <BlueButton
                        text="Get coins"
                        onPress={handleStartAd}
                        icon={require('../../assets/icons/video.png')}
                        classname="w-[90%]"
                    />
                </View>
            </View>

            {isLoading && (
                <View className="absolute inset-0 z-50 items-center justify-center bg-black/50">
                    <ActivityIndicator size="large" color="#3B82F6" />
                </View>
            )}

            <View 
                className="absolute top-0 bottom-0 left-0 right-0"
                style={{ height: SCREEN_HEIGHT }}
            >
                {coins.map((coin, index) => (
                    <AnimatedCoin
                        key={coin.id}
                        startPosition={coin.startPosition}
                        index={index}
                        totalCoins={coins.length}
                        onAnimationEnd={() => {
                            setCoins([]);
                        }}
                    />
                ))}
            </View>

            <InfoModal
                showModal={showErrorModal}
                setShowModal={setShowErrorModal}
                type="error"
                title="Error"
                message={errorMessage}
            />

            <BottomNav currentRoute="Matches" />
        </SafeAreaView>
    );
};

export default AddMoneyScreen;
