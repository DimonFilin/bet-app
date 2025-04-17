import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { PANDASCORE_TOKEN } from '@env';

const TeamDisplay = ({ teamId, teamName, hasBet, isLeft, isSelected, isCalculatorOpen }) => {
    const [teamImage, setTeamImage] = useState('https://dimaf.edu.andarrr.co.uk/api/upload/default.webp');

    useEffect(() => {
        const fetchTeamImage = async () => {
            if (!teamId) return;

            try {
                const response = await fetch(`https://api.pandascore.co/teams/${teamId}`, {
                    headers: {
                        'Authorization': `Bearer ${PANDASCORE_TOKEN}`
                    }
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data.image_url) {
                        setTeamImage(data.image_url);
                    }
                }
            } catch (error) {
                console.error('Error fetching team image:', error);
            }
        };

        fetchTeamImage();
    }, [teamId]);

    // Определяем стиль обводки в зависимости от состояния
    const getBorderStyle = () => {
        if (hasBet) {
            return 'border-2 border-blue-500';
        } else if (isSelected && isCalculatorOpen) {
            return 'border-2 border-blue-500';
        } else if (isCalculatorOpen) {
            return 'border border-gray-600';
        } else {
            return hasBet ? 'border-2 border-blue-500' : 'border border-gray-600';
        }
    };

    return (
        <View className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${getBorderStyle()}`}>
            {isLeft ? (
                <>
                    <Text className="text-[12px] text-theme-primary max-w-[80px] text-center">{teamName}</Text>
                    <Image
                        source={{ uri: teamImage }}
                        className="h-[35px] w-[35px] mb-1"
                        resizeMode="contain"
                    />
                </>
            ) : (
                <>
                    <Image
                        source={{ uri: teamImage }}
                        className="h-[35px] w-[35px] mb-1"
                        resizeMode="contain"
                    />
                    <Text className="ml-2 text-[12px] text-theme-primary max-w-[90px] text-center">{teamName}</Text>
                </>
            )}
        </View>
    );
};

export default TeamDisplay; 