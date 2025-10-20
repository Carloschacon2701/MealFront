import CustomTabBar from '@/components/CustomTabBar';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
        animation: 'shift',
        animationDuration: 250,
        lazy: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          animation: 'fade',
          animationDuration: 200,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Analytics',
          animation: 'fade',
          animationDuration: 200,
        }}
      />
    </Tabs>
  );
}
