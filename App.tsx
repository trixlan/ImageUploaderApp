// App.tsx
import React, { StrictMode } from 'react';
import { StatusBar } from 'react-native';
import { HomeScreen } from './src/screens/HomeScreen';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => (
  <>
    <StrictMode>
      <SafeAreaProvider>
        <SafeAreaView style={{flex: 1}}>
          <HomeScreen />
        </SafeAreaView>
      </SafeAreaProvider>
    </StrictMode>
  </>
);

export default App;
