import { View, Text, Image, StatusBar, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native';

export default function SighUpScreen() { 
    const navigation = useNavigation();
    return (
        
            <View className="w-full h-full bg-white">
                <Animated.View
        style={{}}
      />
                <StatusBar style="light" />
                <Image source={require('../assets/background.png')} className="top-0 w-full h-full" />
                <View className="absolute w-full h-full">
                    <View className="flex-row justify-around w-full ">
                        <Animated.Image entering={FadeInUp.delay(200).duration(1000).springify()} className="h-[240] w-[80] " source={require('../assets/light.png')} />
                        <Animated.Image entering={FadeInUp.delay(400).duration(1000).springify()}  className="h-[160] w-[65]" source={require('../assets/light.png')} />

                    </View>

                    {/* Title */}
                    <View className="flex items-center pt-3">
                        <Animated.Text entering={FadeInUp.duration(1000).springify()}  className="text-5xl font-bold text-white">
                            Sigh up
                        </Animated.Text>
                    </View>

                    {/* title and form */}
                    <View className="justify-end flex-1 w-full pb-5">
                        {/* form */}
                        <View className="flex items-center mx-4 space-y-4">
                        <Animated.View entering={FadeInDown.duration(1000).springify()}className="w-full p-5 bg-black/5 rounded-2xl">
                                <TextInput placeholder='Username' placeholderTextColor={'gray'} />
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(200).duration(1000).springify()}className="w-full p-5 bg-black/5 rounded-2xl">
                                <TextInput placeholder='Email' placeholderTextColor={'gray'} />
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(400).duration(1000).springify()} className="w-full p-5 mb-3 bg-black/5 rounded-2xl">
                                <TextInput placeholder='Password' placeholderTextColor={'gray'} secureTextEntry={true} />
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(600).duration(1000).springify()} className="w-full">
                                <TouchableOpacity
                                    className="w-full p-3 mb-3 bg-sky-400 rounded-2xl">
                                    <Text className="text-xl font-bold text-center text-white">Sign up</Text> </TouchableOpacity>
                            </Animated.View>
                            <Animated.View entering={FadeInDown.delay(800).duration(1000).springify()} className="flex-row justify-center">
                                <Text>ALready have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                    <Text className="text-sky-600">LogIn
                                    </Text>
                                </TouchableOpacity>
                            </Animated.View>
                        </View>
                    </View>
                </View>
            </View>
        
    )
}