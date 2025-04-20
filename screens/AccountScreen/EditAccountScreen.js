import React, { useState, useEffect } from 'react';
import { View, SafeAreaView, Text, Image, TouchableOpacity, Modal } from 'react-native';
import { useAuth } from '../../dataConnection/AuthContext';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';
import NameInput from '../components/NameInput';
import BlueButton from '../components/BlueButton';
import BottomNav from '../components/BottomNav';
import ImagePickerComponent from './MyAccount/ImagePicker';
import Spinner from 'react-native-loading-spinner-overlay';
import { api } from '../../dataConnection/apiRequests';

const EditAccountScreen = () => {
  const { user, updateUser } = useAuth();
  const navigation = useNavigation();
  const [name, setName] = useState(user?.name || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [tempImageUri, setTempImageUri] = useState(null);
  const [isImageModalVisible, setIsImageModalVisible] = useState(false);

  useEffect(() => {
    if (user?.id) {
      setTempImageUri(`https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp`);
    }
  }, [user]);

  const handleImageChange = (uri) => {
    setTempImageUri(uri);
  };

  const handleImagePress = () => {
    setIsImageModalVisible(true);
  };

  const handleSaveChanges = async () => {
    setLoading(true);
    try {
      let hasChanges = false;

      if (name !== user?.name) {
        await api.updateName(user.id, name);
        await api.updateUserData(user, updateUser);
        hasChanges = true;
      }
      
      if (tempImageUri && tempImageUri !== `https://dimaf.edu.andarrr.co.uk/api/upload/${user.id}.webp`) {
        await api.uploadImage(user.id, { uri: tempImageUri });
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

  return (
    <SafeAreaView className="flex-1 bg-theme-base">
      <View className="flex-1">
        <Header 
          name="Edit profile" 
          type="add-money" 
          showBackButton={true}
        />

        <View className="items-center flex-1 p-4">
          <ImagePickerComponent
            userId={user?.id}
            onImageChange={handleImageChange}
            onImagePress={handleImagePress}
          />

          <Modal
            visible={isImageModalVisible}
            transparent={true}
            onRequestClose={() => setIsImageModalVisible(false)}
          >
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => setIsImageModalVisible(false)}
              className="items-center justify-center flex-1 bg-black/50"
            >
              <View className="w-[80%] aspect-square">
                <Image
                  source={{ uri: tempImageUri }}
                  className="w-full h-full rounded-lg"
                />
              </View>
            </TouchableOpacity>
          </Modal>

          <NameInput
            value={name}
            onChangeText={setName}
            error={error}
            baseValue={''}
          />

          <View className="w-full mt-4">
            <BlueButton
              text="Save changes"
              onPress={handleSaveChanges}
            />
          </View>
        </View>
      </View>

      <BottomNav currentRoute="MyAccount" />
      <Spinner visible={loading} textContent={'Loading...'} textStyle={{ color: '#FFF' }} />
    </SafeAreaView>
  );
};

export default EditAccountScreen;
