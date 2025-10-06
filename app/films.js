import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import movies from '../src/data/movies.json';
import { useWatchlist } from '../src/lib/WatchlistContext';

export default function Films() {
  const { items, toggle } = useWatchlist();

  const renderItem = ({ item }) => {
    const inList = items.some(m => m.id === item.id);
    return (
      <View style={styles.item}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>{item.year || item.releaseYear}</Text>

        <Pressable
          onPress={() => toggle(item)}
          style={[styles.button, inList ? styles.buttonSecondary : styles.buttonPrimary]}
        >
          <Text style={[styles.buttonText, inList ? styles.buttonTextSecondary : styles.buttonTextPrimary]}>
            {inList ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <FlatList
      data={movies}
      keyExtractor={m => String(m.id || m.title)}
      renderItem={renderItem}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 40,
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
  buttonPrimary: {
    backgroundColor: '#000',
  },
  buttonSecondary: {
    backgroundColor: '#ddd',
  },
  buttonText: {
    fontSize: 14,
  },
  buttonTextPrimary: {
    color: '#fff',
  },
  buttonTextSecondary: {
    color: '#000',
  },
});
