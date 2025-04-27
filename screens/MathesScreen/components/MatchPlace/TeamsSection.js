import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import TeamDisplay from '../../../components/TeamDisplay/TeamDisplay';

const TeamsSection = ({ 
    match, 
    hasBetOnTeamA, 
    hasBetOnTeamB, 
    selectedTeam, 
    isCalculatorOpen, 
    isSelected, 
    onTeamSelect 
}) => {
    return (
        <View className="flex-row items-center justify-between mb-3">
            <TouchableOpacity
                onPress={() => onTeamSelect(1)}
                disabled={!isCalculatorOpen || !isSelected}
            >
                <TeamDisplay
                    teamId={match.teamAId}
                    teamName={match.teamA}
                    hasBet={hasBetOnTeamA}
                    isLeft={true}
                    isSelected={selectedTeam === 1}
                    isCalculatorOpen={isCalculatorOpen && isSelected}
                />
            </TouchableOpacity>

            <View className="mx-2">
                <Text className="text-xl text-gray-100">VS</Text>
            </View>

            <TouchableOpacity
                onPress={() => onTeamSelect(2)}
                disabled={!isCalculatorOpen || !isSelected}
            >
                <TeamDisplay
                    teamId={match.teamBId}
                    teamName={match.teamB}
                    hasBet={hasBetOnTeamB}
                    isLeft={false}
                    isSelected={selectedTeam === 2}
                    isCalculatorOpen={isCalculatorOpen && isSelected}
                />
            </TouchableOpacity>
        </View>
    );
};

export default TeamsSection; 