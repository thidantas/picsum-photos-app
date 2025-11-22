import React from 'react'
import { Tabs } from 'expo-router'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

import { useAppTheme, useSafeArea } from '@hooks'

export default function TabLayout() {
  const { bottom } = useSafeArea()
  const { colors } = useAppTheme()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.yellowPrimary,
        tabBarInactiveTintColor: colors.gray,
        tabBarStyle: {
          backgroundColor: colors.mainBackground,
          paddingTop: 0,
          height: 70,
          borderTopWidth: 3,
          borderTopColor: colors.yellowPrimary,
          paddingBottom: bottom
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold',
          color: colors.text
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ focused }) => {
            return (
              <MaterialIcons
                name="home"
                size={24}
                color={focused ? colors.yellowPrimary : colors.gray}
              />
            )
          }
        }}
      />

      <Tabs.Screen
        name="imageList"
        options={{
          title: 'Explorar',
          tabBarIcon: ({ focused }) => {
            return (
              <MaterialIcons
                name="search"
                size={24}
                color={focused ? colors.yellowPrimary : colors.gray}
              />
            )
          }
        }}
      />

      <Tabs.Screen
        name="save"
        options={{
          title: 'Salvos',
          tabBarIcon: ({ focused }) => {
            return (
              <MaterialIcons
                name="save-alt"
                size={24}
                color={focused ? colors.yellowPrimary : colors.gray}
              />
            )
          }
        }}
      />
    </Tabs>
  )
}
