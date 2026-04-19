import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as SecureStore from 'expo-secure-store';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';

const Stack = createStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const token = await SecureStore.getItemAsync('token');
        setIsLoggedIn(!!token);
      } catch (e) {
        console.log(e);
      }
      setIsLoading(false);
    };

    checkToken();
  }, []);

  if (isLoading) {
    return null; 
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home">
          {props => (
            <HomeScreen 
              {...props} 
              isLoggedIn={isLoggedIn} 
              onLogout={() => setIsLoggedIn(false)} 
            />
          )}
        </Stack.Screen>
        
        <Stack.Screen name="Login">
          {props => (
            <LoginScreen 
              {...props} 
              onLogin={() => setIsLoggedIn(true)} 
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Register">
          {props => (
            <RegisterScreen 
              {...props} 
              onRegister={() => setIsLoggedIn(true)} 
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
