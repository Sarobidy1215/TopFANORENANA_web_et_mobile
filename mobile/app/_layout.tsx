import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  // S'assure que si l'app recharge, elle revient sur les onglets
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        {/* L'interface principale avec la barre d'onglets */}
        <Stack.Screen name="(tabs)" />

        {/* ON DÉCLARE LES NOUVELLES ROUTES ICI */}
        <Stack.Screen 
          name="Login" 
          options={{ 
            presentation: 'modal', // Animation moderne (iOS)
            headerShown: false 
          }} 
        />
        <Stack.Screen 
          name="Register" 
          options={{ 
            headerShown: false 
          }} 
        />
        
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}