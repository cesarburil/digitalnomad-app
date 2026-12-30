import theme from '@/src/ui/theme/theme';
import { ThemeProvider } from '@shopify/restyle';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AlertFeedback } from '@/src/infra/feedbackService/adapters/Alert/AlertFeedback';
import { FeedbackProvider } from '@/src/infra/feedbackService/FeedbackProvider';
import { InMemoryRepository } from '@/src/infra/repositories/adapters/inMemory';
import { RepositoryProvider } from '@/src/infra/repositories/RepositoryProvider';
import { useFonts } from "expo-font";

export const unstable_settings = {
  anchor: '(tabs)',
};

if (__DEV__) {
  require("../ReactotronConfig");
}



export default function RootLayout() {

  const [loaded, error] = useFonts({
    IcoMoon: require('../assets/icomoon/icomoon.ttf'),
    PoppinsBlack: require("../assets/fonts/Poppins-Black.ttf"),
    PoppinsSemiBold: require("../assets/fonts/Poppins-SemiBold.ttf"),
    PoppinsBlackItalic: require("../assets/fonts/Poppins-BlackItalic.ttf"),
    PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
    PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
    PoppinsExtraBold: require("../assets/fonts/Poppins-ExtraBold.ttf"),
    PoppinsThin: require("../assets/fonts/Poppins-Thin.ttf")
  });

  if (!loaded) {
    return null;
  }

  return (
    <FeedbackProvider value={AlertFeedback}>
      <RepositoryProvider value={InMemoryRepository}>
        <ThemeProvider theme={theme}>
          <Stack screenOptions={{ headerShown: false, fullScreenGestureEnabled: true, contentStyle: { backgroundColor: theme.colors.mainBackground } }}>
            <Stack.Screen name="(protected)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          </Stack>
          <StatusBar style='dark' />
        </ThemeProvider>
      </RepositoryProvider>
    </FeedbackProvider>
  );

}
