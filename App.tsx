import React, { Component } from "react";
import { NavigationContainer } from '@react-navigation/native'; 
import RootStack from "./navigation/RootStack";
import { Provider as PaperProvider } from 'react-native-paper';
export default class App extends Component {
  render() {
    return (
      <NavigationContainer>
        <PaperProvider>
          <RootStack />
        </PaperProvider>
      </NavigationContainer>
    );
  }
}