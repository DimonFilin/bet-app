import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import TeamDisplay from './TeamDisplay/TeamDisplay';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';
const TeamsSection = ({
    match,
    hasBetOnTeamA,
    hasBetOnTeamB,
    selectedTeam,
    isCalculatorOpen,
    isSelected,
    onTeamSelect,
}) => {
    return (
        <View className="flex-row items-center justify-between mb-3 sm:mb-6">
            <TouchableOpacity
                onPress={() => onTeamSelect(1)}
                disabled={!isCalculatorOpen || !isSelected}
            >
                <TeamDisplay
                    teamId={String(match.teamAId)}
                    teamName={match.teamA}
                    hasBet={hasBetOnTeamA}
                    isLeft={true}
                    isSelected={selectedTeam === 1}
                    isCalculatorOpen={isCalculatorOpen && isSelected}
                />
            </TouchableOpacity>

            <View className="mx-[2px] xs:mx-2 sm:mx-4">
                <AdaptiveText size="base" className2="text-theme-primary">
                    VS
                </AdaptiveText>
            </View>

            <TouchableOpacity
                onPress={() => onTeamSelect(2)}
                disabled={!isCalculatorOpen || !isSelected}
            >
                <TeamDisplay
                    teamId={String(match.teamBId)}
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

TeamsSection.propTypes = {
    match: PropTypes.object.isRequired,
    hasBetOnTeamA: PropTypes.bool.isRequired,
    hasBetOnTeamB: PropTypes.bool.isRequired,
    selectedTeam: PropTypes.number.isRequired,
    isCalculatorOpen: PropTypes.bool.isRequired,
    isSelected: PropTypes.bool.isRequired,
    onTeamSelect: PropTypes.func.isRequired,
};

export default TeamsSection;
