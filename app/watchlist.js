import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useWatchlist } from '../src/lib/WatchlistContext';

export default function Watchlist() {
  const { items, remove } = useWatchlist();

  if (!items.length) {
    return (
      <View style={styles.emptyWrap}>
        <Text style={styles.emptyText}>
          Your watchlist is empty. Add movies from Films.
        </Text>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemSubtitle}>{item.year || item.releaseYear}</Text>

      <Pressable onPress={() => remove(item.id)} style={[styles.button, styles.buttonSecondary]}>
        <Text style={[styles.buttonText, styles.buttonTextSecondary]}>Remove</Text>
      </Pressable>
    </View>
  );

  return (
    <FlatList
      data={items}
      keyExtractor={m => String(m.id)}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 40,
  },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  itemSubtitle: {
    color: '#666',
    marginTop: 2,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  buttonSecondary: {
    backgroundColor: '#eee',
  },
  buttonText: {
    fontSize: 14,
  },
  buttonTextSecondary: {
    color: '#000',
  },
});
