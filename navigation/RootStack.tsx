import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../Src/Component/Login/login';
import SignUp from '../Src/Component/SignUp/SignUp';
import ForgotPassword from '../Src/Component/ForgotPassword/ForgotPassword';
import BottomTabNavigator from './BottomTabNavigator';
import VegDetail from '../Src/Component/VegDetail/VegDetail';

const Stack = createStackNavigator();

const RootStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen 
       name="Login" 
       options={{ headerShown: false }}
       component={Login} />
      <Stack.Screen 
       name="SignUp" 
       options={{ headerShown: false }}
       component={SignUp} />
      <Stack.Screen 
       name="ForgotPassword" 
       options={{ headerShown: false }}
       component={ForgotPassword} />
      <Stack.Screen 
       name="MainTabs" 
       options={{ headerShown: false }}
       component={BottomTabNavigator} />
      <Stack.Screen 
       name="VegDetail" 
       options={{ headerShown: false }}
       component={VegDetail} />
    </Stack.Navigator>
  );
};

export default RootStack;