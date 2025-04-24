import { View, Text, Image } from 'react-native';
import { format } from 'date-fns';

const BetItem = ({ bet }) => {
    const getStatusStyle = () => {
        switch (bet.status) {
            case 'Win':
                return 'border-yellow-500';
            case 'Lose':
                return 'border-red-500';
            default:
                return 'border-green-500';
        }
    };

    const getAmountStyle = () => {
        switch (bet.status) {
            case 'Win':
                return 'text-yellow-500';
            case 'Lose':
                return 'text-red-500';
            default:
                return 'text-green-500';
        }
    };

    const getAmountText = () => {
        switch (bet.status) {
            case 'Win':
                return `+${bet.sum}gg`;
            case 'Lose':
                return `-${bet.sum}gg`;
            default:
                return `${bet.sum}gg`;
        }
    };

    const formatDate = (dateString) => {
        try {
            const date = new Date(dateString);
            return format(date, 'dd MMM HH:mm');
        } catch (error) {
            return 'Invalid date';
        }
    };

    return (
        <View className={`p-4 mx-4 my-2 shadow-md bg-primary rounded-xl border-2 ${getStatusStyle()}`}>
            <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center">
                    <Text className="mr-2 text-lg font-bold text-white">
                        {bet.match.sportType}
                    </Text>
                    <Text className="text-sm text-gray-300">
                        {bet.matchName}
                    </Text>
                </View>
            </View>

            <View className="flex-row items-center justify-between py-4">
                <View className="items-center flex-1">
                    <View className="flex-row items-center">
                        {bet.match.teamAIcon && (
                            <Image
                                source={{ uri: bet.match.teamAIcon }}
                                className="w-6 h-6 mr-2"
                                resizeMode="contain"
                            />
                        )}
                        <Text className={`text-lg font-semibold ${
                            bet.team === 1 ? 'text-blue-400' : 'text-white'
                        }`}>
                            {bet.match.teamA}
                        </Text>
                    </View>
                </View>
                
                <View className="items-center px-4">
                    <Text className="text-xl font-bold text-gray-800">VS</Text>
                </View>
                
                <View className="items-center flex-1">
                    <View className="flex-row items-center">
                        {bet.match.teamBIcon && (
                            <Image
                                source={{ uri: bet.match.teamBIcon }}
                                className="w-6 h-6 mr-2"
                                resizeMode="contain"
                            />
                        )}
                        <Text className={`text-lg font-semibold ${
                            bet.team === 2 ? 'text-blue-400' : 'text-white'
                        }`}>
                            {bet.match.teamB}
                        </Text>
                    </View>
                </View>
            </View>

            <View className="flex-row items-center justify-between mt-2">
                <Text className="text-sm text-gray-300">
                    {formatDate(bet.match.date)}
                </Text>
                <View className={`px-3 py-1 rounded-lg ${getAmountStyle()}`}>
                    <Text className="text-sm font-semibold">
                        {getAmountText()}
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default BetItem; 