import React from 'react';
import { View } from 'react-native';
import BetFooter from './BetTimeStatus';
import BetHeader from './BetHeader';
import TeamsSection from './TeamsSection';
import PropTypes from 'prop-types';

const BetPlace = ({ bet }) => {
    const hasBetOnTeamA = bet.team == 1;
    const hasBetOnTeamB = bet.team == 2;

    return (
        <View className={`p-4 pb-0 mb-7 rounded-lg bg-theme-accent border-theme-subtle border w-full`}>
            <BetHeader
                bet={bet}
                status={bet.status}
            />
            <TeamsSection
                match={bet.match}
                hasBetOnTeamA={hasBetOnTeamA}
                hasBetOnTeamB={hasBetOnTeamB}
            />
            <BetFooter bet={bet} />
        </View>
    );
};

BetPlace.propTypes = {
    bet: PropTypes.object.with({
        match: PropTypes.object.isRequired,
        team: PropTypes.number.isRequired,
        sum: PropTypes.number.isRequired,
        status: PropTypes.string.isRequired,
    }).isRequired,
}

export default BetPlace;