import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useWatchlist } from '../lib/WatchlistContext';

export default function WatchlistScreen() {
  const { items, remove } = useWatchlist();

  if (!items.length) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 16, color: '#666', textAlign: 'center' }}>
          Your watchlist is empty. Add movies from the Home tab.
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.title}</Text>
      <Text style={{ color: '#666', marginTop: 2 }}>{item.year}</Text>
      <TouchableOpacity
        onPress={() => remove(item.id)}
        style={{
          alignSelf: 'flex-start',
          marginTop: 8,
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 8,
          backgroundColor: '#eee'
        }}>
        <Text>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(m) => m.id}
      renderItem={renderItem}
      contentContainerStyle={{ paddingBottom: 40 }}
    />
  );
}
