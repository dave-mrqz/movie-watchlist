import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { WatchlistProvider } from '../src/lib/WatchlistContext';

export default function RootLayout() {
  return (
    <WatchlistProvider>
      <Tabs
        screenOptions={{ 
          headerTitleAlign: 'center',
          tabBarActiveTintColor: '#000000ff',
          tabBarInactiveTintColor: '#727272ff',
          tabBarStyle: { borderTopColor: '#000000ff' },
          tabBarLabelStyle: { fontSize: 16 },
          tabBarLabelPosition: 'below-icon',
          
        }}
      >

        <Tabs.Screen name="index" options={{ 
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }} />
        <Tabs.Screen name="films" options={{ 
          title: 'Films',
          tabBarIcon: ({ color, size }) => <Ionicons name="film" size={size} color={color} />,
        }} />
        <Tabs.Screen name="watchlist" options={{ 
          title: 'Watchlist',
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" size={size} color={color} />,
        }} />
      </Tabs>
    </WatchlistProvider>
  );
}
