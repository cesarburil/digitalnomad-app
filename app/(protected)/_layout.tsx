import { Redirect, Stack } from "expo-router";

const userLoggedIn = true;

export default function ProtectedLayout() {

  if (!userLoggedIn) {
    return <Redirect href="/sign-in" />
  }

  return (
    <Stack screenOptions={{ headerShown: false, fullScreenGestureEnabled: true }}>
      <Stack.Screen name="(tabs)" />
    </Stack>
  )
}