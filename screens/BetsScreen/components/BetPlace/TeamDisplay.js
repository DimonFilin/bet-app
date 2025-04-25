import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { PANDASCORE_TOKEN } from '@env';
import defaultTeamImage from '../../../../assets/icons/game.png';

const teamImageCache = new Map();

const TeamDisplay = ({ teamId, teamName, hasBet, isLeft }) => {
    const [teamImage, setTeamImage] = useState(defaultTeamImage);
    const [isDefaultImage, setIsDefaultImage] = useState(true);
    const [isCustomImage, setIsCustomImage] = useState(false);
    const ICONH = 'h-[30px] w-[30px]';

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
        if (hasBet) {
            return 'border-2 border-theme-secondary';
        } else {
            return 'border border-gray-600';
        }
    };

    const renderTeamImage = (right) => {
        if (isDefaultImage) {
            return (
                <Image
                    
                source={typeof teamImage === 'string' ? { uri: teamImage } : teamImage}
                    className={`${ICONH} ${right? 'mr-1': 'ml-2'}`}
                    resizeMode="contain"
                />
            );
        } else {
            return (
                <View className={`p-2 overflow-hidden rounded-full bg-theme-subtle ${right? 'mr-0': 'ml-1'}`}>
                    <Image
                        source={{ uri: teamImage }}
                        className={`${ICONH} `}
                        resizeMode="contain"
                    />
                </View>
            );
        }
    };

    return (
        <View className={`flex-1 flex-row justify-between items-center p-3 rounded-lg ${getBorderStyle()}`}>
            {isLeft ? (
                <View className='flex flex-row items-center justify-between '>
                    <Text className="text-[12px] text-theme-primary w-[65px] text-left">{teamName}</Text>
                    {renderTeamImage(false)}
                </View>
            ) : (
                <>
                    {renderTeamImage(true)}
                    <Text className="ml-2 text-[12px] text-theme-primary w-[65px] text-center">{teamName}</Text>
                </>
            )}
        </View>
    );
};

export default TeamDisplay; 
//const BetPlaceTeamDisplay = ({ teamId, teamName, hasBet, isLeft }) => {
//     return (
//         <TeamDisplay
//             teamId={teamId}
//             teamName={teamName}
//             hasBet={hasBet}
//             isLeft={isLeft}
//             showBorder={true}
//         />
//     );
// };