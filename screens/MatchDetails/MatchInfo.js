import { View, Text } from 'react-native';
import { format } from 'date-fns';

export default function MatchInfo({ match }) {
    return (
        <View className="p-4 mb-4 bg-secondary rounded-xl">
        <Text className="mb-2 text-2xl font-bold text-center">
            {match.sportType}
        </Text>
        <Text className="mb-4 text-center text-gray-200">
            {format(new Date(match.date), 'dd.MM.yyyy')} at {match.time}
        </Text>

        <View className="flex-row items-center justify-between py-4">
            <View className="items-center flex-1">
                <Text className="text-xl font-semibold">{match.teamA}</Text>
            </View>
            <Text className="px-4 text-2xl font-bold">VS</Text>
            <View className="items-center flex-1">
                <Text className="text-xl font-semibold">{match.teamB}</Text>
            </View>
        </View>

        <Text className={`mb-2 text-center text-sm ${match.status === 'waiting' ? 'text-yellow-200' :
            match.status === 'finished' ? 'text-green-200' :
                match.status === 'canceled' ? 'text-red-200' : 'text-gray-200'
            }`}>
            Status: {match.status}
        </Text>
    </View>
    );
}