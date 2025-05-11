import React, { useEffect } from 'react';
import { View, SafeAreaView } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import AdaptiveText from './components/AdaptiveText';

const InProgressScreen = () => {
    const progress = useSharedValue(0.4);

    useEffect(() => {
        progress.value = withRepeat(
            withSequence(
                withTiming(0.6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
                withTiming(0.4, { duration: 2000, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            width: `${progress.value * 100}%`,
        };
    });

    return (
        <View className="flex-1 bg-theme-base">
            <SafeAreaView style={{ backgroundColor: '#fff' }}>
                <Header title="In Progress" showBackButton={true} />
            </SafeAreaView>

            <View className="flex-1">
                <View className="items-center justify-center flex-1 px-5">
                    <AdaptiveText size="3xl" className2="mb-4 text-theme-primary">
                        In Progress
                    </AdaptiveText>
                    <AdaptiveText size="lg" className2="mb-8 text-center text-theme-subtle">
                        We are working on this screen right now
                    </AdaptiveText>

                    <View className="w-4/5">
                        <View className="w-full h-2 overflow-hidden rounded-full bg-theme-muted">
                            <Animated.View
                                className="h-full rounded-full bg-theme-secondary"
                                style={animatedStyle}
                            />
                        </View>
                    </View>
                </View>

                <BottomNav currentRoute={''} />
            </View>
        </View>
    );
};

export default InProgressScreen;
