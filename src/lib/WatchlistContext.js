import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const KEY = '@watchlist:v1';
const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [items, setItems] = useState([]);

  // load on start
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        if (raw) setItems(JSON.parse(raw));
      } catch {}
    })();
  }, []);

  // persist on change
  useEffect(() => {
    AsyncStorage.setItem(KEY, JSON.stringify(items)).catch(() => {});
  }, [items]);

  const add = (movie) => {
    setItems((prev) => (prev.some(m => m.id === movie.id) ? prev : [...prev, movie]));
  };

  const remove = (id) => {
    setItems((prev) => prev.filter(m => m.id !== id));
  };

  const toggle = (movie) => {
    setItems((prev) => (prev.some(m => m.id === movie.id)
      ? prev.filter(m => m.id !== movie.id)
      : [...prev, movie]));
  };

  const value = useMemo(() => ({ items, add, remove, toggle }), [items]);
  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error('useWatchlist must be used within WatchlistProvider');
  return ctx;
}
