import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import defaultTeamImage from '../../../../../assets/icons/game.png';
import { loadCache } from './teamImageCache';
import { fetchTeamImage } from './teamImageService';
import TeamImage from './TeamImage';

const TeamDisplay = ({ 
    teamId, 
    teamName, 
    hasBet, 
    isLeft, 
    isSelected, 
    isCalculatorOpen,
    onTeamSelect,
    showBorder = true,
    imageSize = 'h-[30px] w-[30px] md:h-[50px] md:w-[50px]',
    textSize = 'text-[12px] md:text-base',
    containerClassName = '',
    textClassName = ''
}) => {
    const [teamImage, setTeamImage] = useState(defaultTeamImage);
    const [isDefaultImage, setIsDefaultImage] = useState(true);
    const [isCustomImage, setIsCustomImage] = useState(false);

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
                <View className='flex flex-row items-center justify-between'>
                    <Text className={`${textSize} text-theme-primary w-[65px] md:w-[100px] text-left ${textClassName}`}>
                        {teamName}
                    </Text>
                    <TeamImage 
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={false}
                        imageSize={imageSize}
                    />
                </View>
            ) : (
                <>
                    <TeamImage 
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={true}
                        imageSize={imageSize}
                    />
                    <Text className={`ml-2 ${textSize} text-theme-primary w-[65px] md:w-[100px] text-center ${textClassName}`}>
                        {teamName}
                    </Text>
                </>
            )}
        </View>
    );
};

export default TeamDisplay; 