import React, { useState, useEffect } from 'react';
import { View, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useAuth } from '../../../dataConnection/AuthContext';
import { apiImage } from '../../../dataConnection/apiImageRequests';
import AdaptiveText from '../../components/AdaptiveText';
import PropTypes from 'prop-types';
import { useScreenType } from '../../../hooks/useScreenType';
const UserProfile = ({ onImagePress, imageTimestamp }) => {
    const { user } = useAuth();
    const [imageUrl, setImageUrl] = useState(false);
    const { width: screenWidth } = useWindowDimensions();
    const { isLargeSquareScreen } = useScreenType();
    useEffect(() => {
        async function fetchImage() {
            try {
                const imageExists = await apiImage.checkImageExists(user?.id);
                setImageUrl(imageExists);
            } catch (error) {
                console.error('UserProfile: Error checking image:', error);
                setImageUrl(false);
            }
        }
        fetchImage();
    }, [user?.id, imageTimestamp]);

    return (
        <View className="items-center pt-4">
            <TouchableOpacity
                className="rounded-full items-center justify-center relative border-2 border-[#0166FE]"
                style={{
                    width: screenWidth * 0.23,
                    height: screenWidth * 0.23,
                }}
                onPress={imageUrl ? onImagePress : null}
            >
                {imageUrl ? (
                    <Image
                        source={{
                            uri: `https://dimaf.edu.andarrr.co.uk/api/upload/${user?.id}.webp?t=${imageTimestamp}`,
                            cache: 'reload',
                        }}
                        className="w-24 h-24 rounded-full"
                        style={{
                            width: screenWidth * 0.23,
                            height: screenWidth * 0.23,
                        }}
                        onError={e =>
                            console.error('UserProfile: Image loading error:', e.nativeEvent.error)
                        }
                    />
                ) : (
                    <Image
                        source={require('../../../assets/icons/camera.png')}
                        className="w-8 h-8 rounded-full "
                    />
                )}
            </TouchableOpacity>
            <AdaptiveText size="base" className2="mt-[10px] mb-[10px] font-bold text-theme-primary">
                {user?.name}
            </AdaptiveText>
            <AdaptiveText size="sm" className2="text-theme-subtle ">
                {user?.email}
            </AdaptiveText>
        </View>
    );
};

UserProfile.propTypes = {
    onImagePress: PropTypes.func.isRequired,
    imageTimestamp: PropTypes.number,
};

UserProfile.defaultProps = {
    imageTimestamp: 0,
};

export default UserProfile;
