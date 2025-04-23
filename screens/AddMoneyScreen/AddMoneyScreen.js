import AdPlayer from './AdPlayer';
import React, { useState, useRef } from 'react';
import { View, Text, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import BottomNav from '../components/BottomNav';
import BlueButton from '../components/BlueButton';
import { AnimatedCoin, createCoins } from './Animations';
import Rays from './Rays';

const AddMoneyScreen = () => {

  const adRef = useRef();

  const handleStartAd = () => {
    adRef.current?.playAd();
  };

  const handleAfterAd = () => {
    const coinCount = Math.floor(Math.random() * 50) + 10;
    setTimeout(() => {
        setCoins(createCoins(coinCount));

    }, 1000);

    setTimeout(() => {
        setCoins([]);
    }, 5000);
  };
    const [coins, setCoins] = useState([]);

    const handleGetCoins = () => {
        console.log('Getting coins...');
        handleStartAd();        
    };

    return (
        <SafeAreaView className="flex-1 bg-theme-base">
          <AdPlayer ref={adRef} onAdFinished={handleAfterAd} source={require('../../assets/advert_video.mp4')} />
            <Header title="Add Money" showBackButton={true} />
            
            <View className="items-center justify-center flex-1 px-4">
                <View className="w-full p-8 bg-theme-accent rounded-2xl">
                    <Text className="mb-4 text-3xl font-bold text-center text-theme-primary">
                        Not enough coins. Get coins for free
                    </Text>

                    <View className="relative items-center my-8">
                        <View className="relative w-32 h-32">
                            <Rays width={160} height={160} />
                            <Image
                                source={require('../../assets/games/coins-lg.png')}
                                className="w-32 h-32"
                                resizeMode="contain"
                            />
                        </View>
                        <Text className="mt-4 text-4xl font-bold text-theme-primary">
                            1000 gg
                        </Text>
                    </View>

                    <BlueButton
                        text="Get coins"
                        onPress={handleGetCoins}
                        icon={require('../../assets/games/video.png')}
                    />
                </View>
            </View>

            <View style={{ 
                position: 'absolute', 
                top: 0, 
                left: 0, 
                right: 0, 
                bottom: 0, 
                pointerEvents: 'none',
                overflow: 'hidden'
            }}>
                {coins.map((coin) => (
                    <AnimatedCoin
                        key={coin.id}
                        startPosition={coin.startPosition}
                        onAnimationEnd={() => {
                            setCoins(prevCoins => 
                                prevCoins.filter(c => c.id !== coin.id)
                            );
                        }}
                    />
                ))}
            </View>

            <BottomNav currentRoute="Mathes" />
        </SafeAreaView>
    );
};

export default AddMoneyScreen;
