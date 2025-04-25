import { View, Text, Image } from 'react-native';

export default function NoMatches() {
    return (
        <View className="items-center justify-center flex-1 mt-[50%]">
            <Image source={require('../../../assets/icons/swords.png')} className="w-[66px] h-[66px] opacity-50 mb-2" />
            <Text className="text-[28px] text-center text-gray-500">There are no matches for this game</Text>
        </View>
    )
}
