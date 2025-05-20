import React, { useState, useEffect } from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import PropTypes from 'prop-types';
import defaultTeamImage from '../../../assets/icons/game.png';
import { loadCache } from './teamImageCache';
import { fetchTeamImage } from './teamImageService';
import TeamImage from './TeamImage';

const TeamDisplay = ({
    teamId,
    teamName,
    hasBet = false,
    isLeft = true,
    isSelected = false,
    isCalculatorOpen = false,
    onTeamSelect,
    showBorder = true,
    containerClassName = '',
    textClassName = '',
}) => {
    const { width: screenWidth } = useWindowDimensions();
    const [teamImage, setTeamImage] = useState(defaultTeamImage);
    const [isDefaultImage, setIsDefaultImage] = useState(true);
    const [, setIsCustomImage] = useState(false);

    const getAdjustedWidth = baseWidth => {
        return screenWidth > 433 ? baseWidth * 0.95 : baseWidth;
    };

    useEffect(() => {
        loadCache();
    }, []);

    useEffect(() => {
        const loadTeamImage = async () => {
            const imageUrl = await fetchTeamImage(teamId, teamName);
            if (imageUrl) {
                setTeamImage(imageUrl);
                setIsCustomImage(true);
                setIsDefaultImage(false);
            } else {
                setIsCustomImage(false);
                setIsDefaultImage(true);
            }
        };

        loadTeamImage();
    }, [teamId, teamName]);

    const getBorderStyle = () => {
        if (!showBorder) return '';

        if (isCalculatorOpen) {
            if (isSelected) {
                return 'border-2 border-blue-500';
            } else {
                return 'border border-gray-600';
            }
        } else if (hasBet) {
            return 'border-2 border-blue-500';
        } else {
            return 'border border-gray-600';
        }
    };

    const handlePress = () => {
        if (onTeamSelect && teamId) {
            onTeamSelect(teamId);
        }
    };

    return (
        <View
            className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${getBorderStyle()} ${containerClassName}`}
            onTouchEnd={handlePress}
        >
            {isLeft ? (
                <View className="flex-row items-center justify-between flex-1">
                    <Text
                        className={`mr-1 text-theme-primary text-center ${textClassName} text-xs sm:text-base md:text-xl`}
                        style={{
                            width: getAdjustedWidth(screenWidth * 0.16),
                        }}
                    >
                        {teamName}
                    </Text>
                    <TeamImage
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={false}
                        width={getAdjustedWidth(screenWidth * 0.08)}
                        className={`aspect-square object-contain`}
                    />
                </View>
            ) : (
                <View className="flex-row items-center justify-between flex-1">
                    <TeamImage
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={true}
                        width={getAdjustedWidth(screenWidth * 0.08)}
                        className={`aspect-square object-contain`}
                    />
                    <Text
                        className={`ml-2  text-theme-primary text-center ${textClassName} text-xs sm:text-base md:text-xl`}
                        style={{
                            width: getAdjustedWidth(screenWidth * 0.16),
                        }}
                    >
                        {teamName}
                    </Text>
                </View>
            )}
        </View>
    );
};

TeamDisplay.propTypes = {
    teamId: PropTypes.string.isRequired,
    teamName: PropTypes.string.isRequired,
    hasBet: PropTypes.bool,
    isLeft: PropTypes.bool,
    isSelected: PropTypes.bool,
    isCalculatorOpen: PropTypes.bool,
    onTeamSelect: PropTypes.func,
    showBorder: PropTypes.bool,
    containerClassName: PropTypes.string,
    textClassName: PropTypes.string,
};

export default TeamDisplay;
