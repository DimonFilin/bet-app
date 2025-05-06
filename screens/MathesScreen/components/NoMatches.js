import { View, Text, Image, Dimensions } from 'react-native';
import AdaptiveText from '../../components/AdaptiveText';
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
export default function NoMatches() {
    return (
        <View className="items-center justify-center flex-1 mt-[50%]">
            <Image source={require('../../../assets/icons/swords.png')} className="w-[66px] h-[66px] opacity-50 mb-2" 
            style={{
                width: screenWidth * 0.175,
                height: screenWidth * 0.175,
            }}
            />
            <AdaptiveText size="2xl" className2="text-center text-gray-500">There are no matches for this game</AdaptiveText>
        </View>
    )
}
