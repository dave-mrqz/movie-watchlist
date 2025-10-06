import { Tabs } from 'expo-router';
import { WatchlistProvider } from '../src/lib/WatchlistContext';

export default function RootLayout() {
  return (
    <WatchlistProvider>
      <Tabs
        screenOptions={({ route }) => ({
          headerTitleAlign: 'center',
          tabBarActiveTintColor: '#000000ff',
          tabBarInactiveTintColor: '#8e8e93',
          tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
          tabBarStyle: { borderTopColor: '#eee', height: 60 },
          // tabBarIcon: ... (Ionicons from earlier)
        })}
      >
        <Tabs.Screen name="index" options={{ title: 'Home' }} />
        <Tabs.Screen name="films" options={{ title: 'Films' }} />
        <Tabs.Screen name="watchlist" options={{ title: 'Watchlist' }} />
      </Tabs>
    </WatchlistProvider>
  );
}
