import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import movies from '../data/movies.json';
import { useWatchlist } from '../lib/WatchlistContext';

export default function HomeScreen() {
  const { items, toggle } = useWatchlist();

  const renderItem = ({ item }) => {
    const inList = items.some(m => m.id === item.id);
    return (
      <View style={{ padding: 16, borderBottomWidth: 1, borderColor: '#eee' }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>{item.title}</Text>
        <Text style={{ color: '#666', marginTop: 2 }}>{item.year}</Text>
        <TouchableOpacity
          onPress={() => toggle(item)}
          style={{
            alignSelf: 'flex-start',
            marginTop: 8,
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 8,
            backgroundColor: inList ? '#ddd' : '#000'
          }}>
          <Text style={{ color: inList ? '#000' : '#fff' }}>
            {inList ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <FlatList
      data={movies}
      keyExtractor={(m) => m.id}
      renderItem={renderItem}
      contentContainerStyle={{ paddingBottom: 40 }}
    />
  );
}
