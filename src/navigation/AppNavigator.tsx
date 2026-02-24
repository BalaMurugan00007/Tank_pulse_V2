import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import OnboardingPagerScreen from '../screens/OnboardingPagerScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import OTPScreen from '../screens/auth/OTPScreen';
import HomeScreen from '../screens/HomeScreen';
import SelectServiceScreen from '../screens/booking/SelectServiceScreen';
import ServiceBookingScreen from '../screens/booking/ServiceBookingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ServiceHistoryScreen from '../screens/history/ServiceHistoryScreen';
import PaymentMethodsScreen from '../screens/PaymentMethodsScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import IoTDashboardScreen from '../screens/IoTDashboardScreen';
import AddDeviceScreen from '../screens/AddDeviceScreen';
import { useTheme } from '../constants/theme';
import { StatusBar } from 'react-native';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
    const { colors, dark } = useTheme();

    return (
        <NavigationContainer>
            <StatusBar
                barStyle={dark ? "light-content" : "dark-content"}
                backgroundColor={colors.background}
            />
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: colors.background },
                    animation: 'slide_from_right',
                }}
                initialRouteName="Splash"
            >
                <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
                <Stack.Screen name="OnboardingPager" component={OnboardingPagerScreen} options={{ animation: 'fade' }} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="OTP" component={OTPScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="SelectService" component={SelectServiceScreen} />
                <Stack.Screen name="ServiceBooking" component={ServiceBookingScreen} />
                <Stack.Screen name="Profile" component={ProfileScreen} />
                <Stack.Screen name="Settings" component={SettingsScreen} />
                <Stack.Screen name="History" component={ServiceHistoryScreen} />
                <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
                <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
                <Stack.Screen name="Subscription" component={SubscriptionScreen} />
                <Stack.Screen name="Analysis" component={IoTDashboardScreen} />
                <Stack.Screen name="AddDevice" component={AddDeviceScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
