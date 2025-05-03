import React, { useState } from 'react';
import { View} from 'react-native';
import BetFooter from './BetTimeStatus';
import BetHeader from './BetHeader';
import TeamsSection from './TeamsSection';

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

export default BetPlace;