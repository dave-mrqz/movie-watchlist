import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Home() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Image
          // Replace with a local asset if you prefer:
          // source={require('../assets/oscar.png')}
          source={{
            uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Academy_Award_trophy.png/480px-Academy_Award_trophy.png'
          }}
          style={styles.image}
          accessible
          accessibilityLabel="Oscar statuette"
        />
        <Text style={styles.title}>Oscars Watchlist</Text>
        <Text style={styles.subtitle}>
          Browse nominees on the Films tab and add them to your Watchlist.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  image: {
    width: 180,
    height: 220,
    resizeMode: 'contain',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});
