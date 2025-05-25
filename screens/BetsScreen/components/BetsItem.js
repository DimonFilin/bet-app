import { View, Text, TouchableOpacity } from 'react-native';
import { format } from 'date-fns';
import React from 'react';
import PropTypes from 'prop-types';

const getTeamName = (match, teamNumber) => {
    return teamNumber === 1 ? match.teamA : match.teamB;
};

const BetItem = ({ item, matches, onMatchPress }) => {
    const match = matches[item.matchId];

    if (!match) return null;

    return (
        <TouchableOpacity onPress={() => onMatchPress(match.id)}>
            <View className="p-4 mx-4 my-2 shadow-md bg-primary rounded-xl">
                <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-lg font-bold text-white">{match.sportType}</Text>
                    <Text className="text-sm text-gray-200">
                        {format(new Date(match.date), 'dd.MM.yyyy')}
                    </Text>
                </View>

                <View className="flex-row items-center justify-between py-4">
                    <View className="items-center flex-1">
                        <Text
                            className={`text-lg font-semibold ${
                                item.team === 1 ? 'text-white' : 'text-blue-300'
                            }`}
                        >
                            {match.teamA}
                        </Text>
                    </View>

                    <View className="items-center px-4">
                        <Text className="text-xl font-bold text-gray-800">VS</Text>
                        <Text className="mt-1 text-sm text-gray-200">{match.time}</Text>
                    </View>

                    <View className="items-center flex-1">
                        <Text
                            className={`text-lg font-semibold ${
                                item.team === 2 ? 'text-white' : 'text-blue-300'
                            }`}
                        >
                            {match.teamB}
                        </Text>
                    </View>
                </View>

                <View className="flex-row items-center justify-between mt-2">
                    <Text
                        className={`text-sm ${
                            match.status === 'waiting'
                                ? 'text-yellow-200'
                                : match.status === 'finished'
                                  ? 'text-green-200'
                                  : match.status === 'canceled'
                                    ? 'text-red-200'
                                    : 'text-gray-200'
                        }`}
                    >
                        Status: {match.status}
                    </Text>
                    <View className="flex-row items-center">
                        <Text className="mr-2 text-sm text-gray-200">Bet: ${item.sum}</Text>
                        <Text className="text-sm text-blue-100">
                            on {getTeamName(match, item.team)}
                        </Text>
                    </View>
                </View>

                {match.status === 'finished' && (
                    <View className="pt-2 mt-2 border-t border-gray-700">
                        <Text
                            className={`text-sm ${
                                match.winner === getTeamName(match, item.team)
                                    ? 'text-green-300'
                                    : 'text-red-300'
                            }`}
                        >
                            {match.winner === getTeamName(match, item.team)
                                ? `Won: $${item.sum * 2}`
                                : 'Lost bet'}
                        </Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

BetItem.propTypes = {
    item: PropTypes.shape({
        matchId: PropTypes.string.isRequired,
        team: PropTypes.number.isRequired,
        sum: PropTypes.number.isRequired,
    }).isRequired,
    matches: PropTypes.object.isRequired,
    onMatchPress: PropTypes.func.isRequired,
};

export default BetItem;
