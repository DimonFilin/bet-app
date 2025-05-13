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
            setError('No internet connection. Please, check your internet connection and try again');
            return;
        }
        let hasChanges = false;

        if (name !== user?.name) {
            await api.updateName(user.id, name);
            await api.updateUserData(user, updateUser);
            hasChanges = true;
        }

        if (
            tempImageUri &&
            tempImageUri !== `https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp`
        ) {
            await apiImage.uploadImage(user.id, { uri: tempImageUri });
            hasChanges = true;
        }
        if (hasChanges) {
            navigation.navigate('MyAccount');
        } else {
            navigation.navigate('MyAccount');
        }
    } catch (error) {
        console.error('Error saving changes:', error);
        setError('Failed to save changes', error.message);
    } finally {
        setLoading(false);
    }
}
