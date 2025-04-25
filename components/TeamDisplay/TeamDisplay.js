import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { PANDASCORE_TOKEN } from '@env';
import defaultTeamImage from '../../assets/icons/game.png';

const teamImageCache = new Map();

const TeamDisplay = ({ 
    teamId, 
    teamName, 
    hasBet, 
    isLeft, 
    isSelected, 
    isCalculatorOpen,
    onTeamSelect,
    showBorder = true,
    imageSize = 'h-[30px] w-[30px]',
    textSize = 'text-[12px]',
    containerClassName = '',
    textClassName = ''
}) => {
    const [teamImage, setTeamImage] = useState(defaultTeamImage);
    const [isDefaultImage, setIsDefaultImage] = useState(true);
    const [isCustomImage, setIsCustomImage] = useState(false);

    useEffect(() => {
        const fetchTeamImage = async () => {
            if (!teamId) {
                return;
            }

            if (teamImageCache.has(teamId)) {
                const cachedImage = teamImageCache.get(teamId);
                setTeamImage(cachedImage);
                setIsCustomImage(true);
                setIsDefaultImage(false);
                return;
            }

            try {
                const response = await fetch(`https://api.pandascore.co/teams/${teamId}`, {
                    headers: {
                        'Authorization': `Bearer ${PANDASCORE_TOKEN}`
                    }
                });
                
                if (response.ok) {
                    const data = await response.json();
                    if (data.image_url) {
                        teamImageCache.set(teamId, data.image_url);
                        setTeamImage(data.image_url);
                        setIsCustomImage(true);
                        setIsDefaultImage(false);
                    } else {
                        console.warn(`Image of team ${teamName} (ID: ${teamId}) not found in API`);
                        setIsCustomImage(false);
                        setIsDefaultImage(true);
                    }
                } else {
                    console.warn(`Error loading image of team ${teamName} (ID: ${teamId}): ${response.status}`);
                    setIsCustomImage(false);
                    setIsDefaultImage(true);
                }
            } catch (error) {
                console.warn(`Error loading image of team ${teamName} (ID: ${teamId}):`, error);
                setIsCustomImage(false);
                setIsDefaultImage(true);
            }
        };

        fetchTeamImage();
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

    const renderTeamImage = (right) => {
        if (isDefaultImage) {
            return (
                <Image
                    source={typeof teamImage === 'string' ? { uri: teamImage } : teamImage}
                    className={`${imageSize} ${right ? 'mr-1' : 'ml-2'}`}
                    resizeMode="contain"
                />
            );
        } else {
            return (
                <View className={`p-2 overflow-hidden rounded-full bg-theme-subtle ${right ? 'mr-0' : 'ml-1'}`}>
                    <Image
                        source={{ uri: teamImage }}
                        className={imageSize}
                        resizeMode="contain"
                    />
                </View>
            );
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
                    <Text className={`${textSize} text-theme-primary w-[65px] text-left ${textClassName}`}>
                        {teamName}
                    </Text>
                    {renderTeamImage(false)}
                </View>
            ) : (
                <>
                    {renderTeamImage(true)}
                    <Text className={`ml-2 ${textSize} text-theme-primary w-[65px] text-center ${textClassName}`}>
                        {teamName}
                    </Text>
                </>
            )}
        </View>
    );
};

export default TeamDisplay; 