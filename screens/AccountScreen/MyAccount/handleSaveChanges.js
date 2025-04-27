import { api } from '../../../dataConnection/apiRequests';
import { apiImage } from '../../../dataConnection/apiImageRequests';

export default handleSaveChanges = (setLoading, name, user, updateUser, tempImageUri, setError, navigation) => {
  return async () => {
    setLoading(true);
    try {
      let hasChanges = false;

      if (name !== user?.name) {
        await api.updateName(user.id, name);
        await api.updateUserData(user, updateUser);
        hasChanges = true;
      }
      
      if (tempImageUri && tempImageUri !== `https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp`) {
        await apiImage.uploadImage(user.id, { uri: tempImageUri });
        hasChanges = true;
      }

      if (hasChanges) {
        console.log('Changes saved successfully');
        navigation.navigate('MyAccount');
      } else {
        console.log('No changes to save');
        navigation.navigate('MyAccount');
      }
    } catch (error) {
      console.error('Error saving changes:', error);
      setError('Failed to save changes');
    } finally {
      setLoading(false);
    }
  };
};