import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store } from './store';
import { AppNavigator } from './navigation';
import { socket } from './services';
import { lightColors } from './theme/colors';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize socket connection when user is authenticated
    const initializeSocket = async () => {
      const state = store.getState();
      if (state.auth.isAuthenticated) {
        try {
          await socket.connect();
        } catch (error) {
          console.error('Failed to connect socket:', error);
        }
      }
    };

    initializeSocket();

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={lightColors.background}
        />
        <AppNavigator />
      </Provider>
    </GestureHandlerRootView>
  );
};

export default App;
