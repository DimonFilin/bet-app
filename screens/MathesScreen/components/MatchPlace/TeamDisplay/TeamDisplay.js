import React, { useState, useEffect } from 'react';
import { View, Text, useWindowDimensions } from 'react-native';
import defaultTeamImage from '../../../../../assets/icons/swords.png';
import { loadCache } from './teamImageCache';
import { fetchTeamImage } from './teamImageService';
import TeamImage from './TeamImage';
import PropTypes from 'prop-types';

const TeamDisplay = ({
    teamId,
    teamName,
    hasBet = false,
    isLeft = true,
    isSelected = false,
    isCalculatorOpen = false,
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
            if (!teamId) {
                console.warn('TeamDisplay: teamId is undefined or null');
                return;
            }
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

    return (
        <View
            className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${getBorderStyle()} ${containerClassName}`}
        >
            {isLeft ? (
                <View className="flex flex-row items-center justify-between">
                    <Text
                        className={` text-theme-primary text-center ${textClassName} text-xs sm:text-base md:text-xl`}
                        style={{
                            width: getAdjustedWidth(screenWidth * 0.16),
                        }}
                    >
                        {teamName}
                    </Text>
                    <TeamImage
                        className={`aspect-square object-contain`}
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={false}
                        width={getAdjustedWidth(screenWidth * 0.08)}
                    />
                </View>
            ) : (
                <>
                    <TeamImage
                        className={`aspect-square object-contain`}
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={true}
                        width={getAdjustedWidth(screenWidth * 0.08)}
                    />
                    <Text
                        className={`ml-2  text-theme-primary text-center ${textClassName} text-xs sm:text-base md:text-xl`}
                        style={{
                            width: getAdjustedWidth(screenWidth * 0.16),
                        }}
                    >
                        {teamName}
                    </Text>
                </>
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
    showBorder: PropTypes.bool,
    containerClassName: PropTypes.string,
    textClassName: PropTypes.string,
};

export default TeamDisplay;
