import 'nativewind';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { FoldingFeatureProvider } from '@logicwind/react-native-fold-detection';
import * as ScreenOrientation from 'expo-screen-orientation';
import LoginScreen from './screens/LoginScreen/LoginScreen';
import SignUpScreen1 from './screens/SignUpScreen1/SignUpScreen1';
import SignUpScreen2 from './screens/SignUpScreen2/SignUpScreen2';
import SignUpScreen3 from './screens/SighUpScreen3/SignUpScreen3';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen/ForgotPasswordScreen';
import { AuthProvider } from './dataConnection/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import MatchesScreen from './screens/MathesScreen/MatchesScreen';
import BetsScreen from './screens/BetsScreen/BetsScreen';
import MyAccountScreen from './screens/AccountScreen/MyAccountScreen';
import EditAccountScreen from './screens/AccountScreen/EditAccountScreen';
import AddMoneyScreen from './screens/AddMoneyScreen/AddMoneyScreen';
import { NetworkStatus } from './screens/components/NetworkStatus';
import { Provider as PaperProvider } from 'react-native-paper';
import InProgressScreen from './screens/InProgressScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    React.useEffect(() => {
        ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    }, []);

    return (
        <PaperProvider>
            <SafeAreaProvider>
                <FoldingFeatureProvider>
                    <SafeAreaView style={{ flex: 1 }} edges={['top', 'left', 'right']}>
                        <AuthProvider>
                            <NotificationProvider>
                                <NavigationContainer>
                                    <NetworkStatus />
                                    <Stack.Navigator
                                        initialRouteName="SignUp1"
                                        screenOptions={{ headerShown: false }}
                                    >
                                        <Stack.Screen name="SignUp1" component={SignUpScreen1} />
                                        <Stack.Screen name="SignUp2" component={SignUpScreen2} />
                                        <Stack.Screen name="SignUp3" component={SignUpScreen3} />
                                        <Stack.Screen name="Login" component={LoginScreen} />
                                        <Stack.Screen
                                            name="ForgotPassword"
                                            component={ForgotPasswordScreen}
                                        />
                                        <Stack.Screen name="Matches" component={MatchesScreen} />
                                        <Stack.Screen name="Bets" component={BetsScreen} />
                                        <Stack.Screen
                                            name="MyAccount"
                                            component={MyAccountScreen}
                                        />
                                        <Stack.Screen
                                            name="EditAccount"
                                            component={EditAccountScreen}
                                        />
                                        <Stack.Screen name="AddMoney" component={AddMoneyScreen} />
                                        <Stack.Screen
                                            name="InProgress"
                                            component={InProgressScreen}
                                        />
                                    </Stack.Navigator>
                                </NavigationContainer>
                            </NotificationProvider>
                        </AuthProvider>
                    </SafeAreaView>
                </FoldingFeatureProvider>
            </SafeAreaProvider>
        </PaperProvider>
    );
}
