import React from 'react';
import { View, Dimensions } from 'react-native';
import BetPlaceTeamDisplay from '../../../components/TeamDisplay/TeamDisplay';

const TeamsSection = ({
    match, hasBetOnTeamA,
    hasBetOnTeamB,
}) => {
    const { width: screenWidth } = Dimensions.get('window');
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
            <View style={{ width: screenWidth * 0.1 }}>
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