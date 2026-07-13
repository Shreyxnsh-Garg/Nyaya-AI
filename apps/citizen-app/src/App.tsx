import 'react-native-gesture-handler';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from '@expo-google-fonts/poppins';
import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from '@expo-google-fonts/poppins';
import { StyleSheet, View } from 'react-native';

import { nyayaColors } from './theme/colors';
import { ThemeProvider } from './theme/ThemeProvider';
import { AppNavigator } from './navigation/AppNavigator';
import { BrandMark, LoadingSpinner } from './components';
import { LanguageProvider } from './i18n/LanguageContext';
import { AppStateProvider } from './state/AppStateContext';

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingScreen}>
        <BrandMark size={96} />
        <LoadingSpinner label="Preparing Nyaya AI" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <ThemeProvider>
          <LanguageProvider>
            <AppStateProvider>
              <AppNavigator />
            </AppStateProvider>
          </LanguageProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    backgroundColor: nyayaColors.light.background,
  },
});