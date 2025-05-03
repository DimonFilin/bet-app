import React from 'react';
import { View, Text } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';

const MatchHeader = ({ match, hasBetOnTeamA, hasBetOnTeamB }) => {
    return (
        <>
            {(hasBetOnTeamA || hasBetOnTeamB) && (
                <View className="absolute z-10 top-2 left-2">
                    <View className="p-1 border-2 border-dashed rounded-full sm:p-3 border-theme-secondary">
                        <AdaptiveText size="2xs" className2="text-theme-primary px-2">Voted</AdaptiveText>
                    </View>
                </View>
            )}
            
            <View className="items-center mb-3">
                <AdaptiveText size="sm" className2="mx-[60px] text-center text-theme-subtle">
                    {match.name || `${match.teamA} vs ${match.teamB}`}
                </AdaptiveText>
            </View>
        </>
    );
};

export default MatchHeader; 