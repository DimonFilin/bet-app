import React, { useState, useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import defaultTeamImage from '../../../assets/icons/game.png';
import { loadCache } from './teamImageCache';
import { fetchTeamImage } from './teamImageService';
import TeamImage from './TeamImage';
const { width: screenWidth } = Dimensions.get('window');
const TeamDisplay = ({ 
    teamId, 
    teamName, 
    hasBet, 
    isLeft, 
    isSelected, 
    isCalculatorOpen,
    onTeamSelect,
    showBorder = true,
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
                    <Text className={`mr-1 text-theme-primary text-left ${textClassName} text-xs md:text-sm lg:text-base xl:text-lg`}
                        style={{
                            width: screenWidth * 0.16,
                        }}
                    >
                        {teamName}
                    </Text>
                    <TeamImage 
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={false}
                        width={screenWidth * 0.08}
                        className={`aspect-square object-contain`} 
                    />
                </View>
            ) : (
                <View className='flex-row items-center justify-between flex-1'>
                    <TeamImage 
                        imageUrl={teamImage}
                        isDefaultImage={isDefaultImage}
                        isRight={true}
                        width={screenWidth * 0.08}
                        className={`aspect-square object-contain`} 
                    />
                     <Text className={`ml-2  text-theme-primary text-right ${textClassName} text-xs md:text-sm lg:text-base xl:text-lg`}
                        style={{
                            width: screenWidth * 0.16,
                        }}
                    >
                        {teamName}
                    </Text>
                </View>
            )}
        </View>
    );
};

export default TeamDisplay; 