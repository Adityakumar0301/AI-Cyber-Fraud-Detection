
import { Tabs } from 'expo-router';

export default function AppTabs() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#080F1E',
          borderTopColor: '#243650',
        },
        tabBarActiveTintColor: '#55C7FF',
        tabBarInactiveTintColor: '#8996AD',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
        }}
      />

      {/* Hidden URL Scanner screen */}
      <Tabs.Screen
        name="url-scanner"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
