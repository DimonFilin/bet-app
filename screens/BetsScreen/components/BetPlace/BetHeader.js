import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import AdaptiveText from '../../../components/AdaptiveText';
import PropTypes from 'prop-types';
import { getGameDisplayName } from '../../../MathesScreen/components/GameItem/gameDisplayNames';

const BetHeader = ({ bet, status }) => {
    const [gameName, setGameName] = useState(bet.match.sportType);

    useEffect(() => {
        let isMounted = true;

        const loadGameName = async () => {
            const name = await getGameDisplayName(bet.match.sportType);
            if (isMounted) {
                setGameName(name);
            }
        };

        loadGameName();

        return () => {
            isMounted = false;
        };
    }, [bet.match.sportType]);

    return (
        <View className="flex-row items-center justify-between mb-5">
            <View className="flex-row items-center">
                <View
                    className={`p-1 md:p-[9px] border-2 border-dashed rounded-full  ${status === 'won' ? 'border-theme-win' : status === 'lost' ? 'border-theme-lose' : status === 'canceled' ? 'border-theme-subtle' : 'border-theme-active'}`}
                >
                    <AdaptiveText size="xs" className2="text-theme-primary px-2">
                        {status === 'won'
                            ? 'Won'
                            : status === 'lost'
                              ? 'Lost'
                              : status === 'canceled'
                                ? 'Canceled'
                                : 'Active'}
                    </AdaptiveText>
                </View>
            </View>
            <AdaptiveText
                size="sm"
                className2="mx-1 text-right text-theme-subtle max-w-[70%] truncate"
            >
                {`${gameName}   ${bet.match.name}`}
            </AdaptiveText>
        </View>
    );
};

BetHeader.propTypes = {
    bet: PropTypes.shape({
        match: PropTypes.object.isRequired,
    }).isRequired,
    status: PropTypes.string.isRequired,
};

export default BetHeader;
