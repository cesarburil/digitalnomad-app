import { Icon } from '@/src/ui/components/Icon';
import useAppTheme from '@/src/ui/theme/useAppTheme';
import { Tabs } from 'expo-router';
import React from 'react';


export default function TabLayout() {

  const { colors } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: colors.greyDark,
        tabBarStyle: {
          borderTopWidth: 0,
          paddingTop: 10,
          backgroundColor: colors.mainBackground
        },
        tabBarLabelStyle: {
          fontFamily: "Poppins",
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ focused }) => <Icon
            name={focused ? 'Home-fill' : 'Home-outline'}
            color={focused ? 'textPrimary' : 'greyDark'}
          ></Icon>,
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ focused }) => <Icon
            name={'Explore'}
            color={focused ? 'textPrimary' : 'greyDark'}
          ></Icon>,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused }) => <Icon
            name={focused ? 'Person-fill' : 'Person-outline'}
            color={focused ? 'textPrimary' : 'greyDark'}
          ></Icon>,
        }}
      />

    </Tabs>
  );
}
