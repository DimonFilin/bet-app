import React from 'react';
import { View, SafeAreaView, Text } from 'react-native';
import { useAuth } from '../../dataConnection/AuthContext';
import UserProfile from './MyAccount/UserProfile';
import AccountButtons from './MyAccount/AccountButtons';
import BottomNav from '../components/BottomNav';
import BlueButton from '../components/BlueButton';
import Header from '../components/Header';

const MyAccountScreen = () => {
  const { logout } = useAuth();

  return (
    <SafeAreaView className="flex-1 bg-theme-base">
      <View className="flex-1">
        {/* Header */}
        <Header name="My account" type="add-money"  />

        {/* Main Content */}
        <View className="flex-1 p-4">
          <UserProfile />
          <View className="mt-4">
            <AccountButtons />
          </View>
        </View>

        {/* Logout Button */}
        <View className="p-4">
          <BlueButton
            text="Log out"
            onPress={logout}
            classname="bg-transparent border border-theme-secondary"
          />
        </View>
        <View className="w-[100%] g-[10%]"></View>
      </View>

      <BottomNav currentRoute="MyAccount"  />
    </SafeAreaView>
  );
};

export default MyAccountScreen;
