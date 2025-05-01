import React from 'react';
import { View, Text } from 'react-native';

const MatchHeader = ({ match, hasBetOnTeamA, hasBetOnTeamB }) => {
    return (
        <>
            {(hasBetOnTeamA || hasBetOnTeamB) && (
                <View className="absolute z-10 top-2 left-2">
                    <View className="p-1 border-2 border-dashed rounded-full md:p-3 border-theme-secondary">
                        <Text className="text-theme-primary text-[10px] md:text-base px-2">Voted</Text>
                    </View>
                </View>
            )}
            
            <View className="items-center mb-3">
                <Text className="mx-[60px] text-sm md:text-lg text-center text-theme-subtle">
                    {match.name || `${match.teamA} vs ${match.teamB}`}
                </Text>
            </View>
        </>
    );
};

export default MatchHeader; 