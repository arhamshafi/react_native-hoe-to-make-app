import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HomeScreen from '../screens/HomeScreen';
import SkillDetails from '../screens/SkillDetail';

export default function AppNavigator() {
    const Stack = createNativeStackNavigator();

    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName='home'
                screenOptions={{
                    headerStyle: { backgroundColor: "#000" },
                    headerTitleStyle: { fontWeight: "bold", color: "#fff" },
                    headerTintColor: "#ff3333",
                    headerShadowVisible: false,
                }}
            >
                <Stack.Screen
                    name='home'
                    component={HomeScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name='SkillDetails'
                    component={SkillDetails}
                    options={{ title: "Skill Details" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}