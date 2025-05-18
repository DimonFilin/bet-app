import React from 'react';
import { View } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';

const MatchHeader = ({ match, hasBetOnTeamA, hasBetOnTeamB, isCalculatorOpen }) => {
    return (
        <>
            {(hasBetOnTeamA || hasBetOnTeamB) && !isCalculatorOpen && (
                <View className="absolute z-[10] top-[-4px] left-2">
                    <View className="p-[2px] border-2 border-dashed rounded-full sm:p-3 border-theme-secondary">
                        <AdaptiveText size="xs" className2="text-theme-primary px-2">
                            Voted
                        </AdaptiveText>
                    </View>
                </View>
            )}

            <View className="items-center pt-2 mb-4 xs:pt-0 xs:mb-3">
                <AdaptiveText
                    size="sm"
                    className2="mx-[19%] text-center text-theme-subtle font-semibold"
                >
                    {match.name || `${match.teamA} vs ${match.teamB}`}
                </AdaptiveText>
            </View>
        </>
    );
};

MatchHeader.propTypes = {
    match: PropTypes.object.isRequired,
    hasBetOnTeamA: PropTypes.bool.isRequired,
    hasBetOnTeamB: PropTypes.bool.isRequired,
    isCalculatorOpen: PropTypes.bool.isRequired,
};

export default MatchHeader;
