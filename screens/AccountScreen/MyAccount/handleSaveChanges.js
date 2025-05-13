import { api } from '../../../dataConnection/apiRequests';
import { apiImage } from '../../../dataConnection/apiImageRequests';
import { checkInternetConnection } from '../../../hooks/useNetworkStatus';

export default async function handleSaveChanges(
    setLoading,
    name,
    user,
    updateUser,
    tempImageUri,
    setError,
    navigation
) {
    setLoading(true);
    try {
        const hasInternet = await checkInternetConnection();
        if (!hasInternet) {
            setError(
                'No internet connection. Please, check your internet connection and try again'
            );
            return;
        }

        if (name !== user?.name) {
            await api.updateName(user.id, name);
            await api.updateUserData(user, updateUser);
        }

        if (tempImageUri) {
            try {
                const isNewImage =
                    tempImageUri !== `https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp`;
                if (isNewImage) {
                    await apiImage.uploadImage(user.id, { uri: tempImageUri });
                }
            } catch (imageError) {
                console.warn('Warning: Failed to upload image:', imageError);
            }
        }

        navigation.navigate('MyAccount');
    } catch (error) {
        console.error('Error saving changes:', error);
        setError('Failed to save changes. Please try again.');
    } finally {
        setLoading(false);
    }
}
