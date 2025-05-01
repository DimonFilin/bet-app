import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import BetPlaceTeamDisplay from '../../../components/TeamDisplay/TeamDisplay';

const TeamsSection = ({
    match, hasBetOnTeamA,
    hasBetOnTeamB,
}) => {
    return (
        <View className="flex-row items-center justify-between w-full mb-3">
            <View className="flex-1">
                <BetPlaceTeamDisplay
                    teamId={match.teamAId}
                    teamName={match.teamA}
                    hasBet={hasBetOnTeamA}
                    isLeft={true}
                />
            </View>
            <View className="mx-2">
                <Text className="text-xl text-gray-100">VS</Text>
            </View>
            <View className="flex-1">
                <BetPlaceTeamDisplay
                    teamId={match.teamBId}
                    teamName={match.teamB}
                    hasBet={hasBetOnTeamB}
                    isLeft={false}
                />
            </View>
        </View>
    );
};

export default TeamsSection; 