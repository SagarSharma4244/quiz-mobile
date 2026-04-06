import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Text } from '@/components/ui/Text';
import { ListItem, ListItemProps } from '@/components/ui/ListItem';
import { SearchBar } from '@/components/ui/SearchBar';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { colors, spacing } from '@/theme';
import { useRouter } from 'expo-router';

// ── Data ─────────────────────────────────────────────────────────────────────

const FAVOURITES: (Omit<ListItemProps, 'showDivider'> & { id: string })[] = [
  {
    id: '1',
    icon: { name: 'logo-react',             color: '#61DAFB', bg: '#61DAFB18', size: 32 },
    title: 'React JS',
    subtitle: 'Frontend Framework',
    rightLabel: '$9.99',
  },
  {
    id: '2',
    icon: { name: 'logo-javascript',        color: '#F7DF1E', bg: '#F7DF1E18', size: 32 },
    title: 'JavaScript',
    subtitle: 'Web, Beginner',
    rightLabel: '$7.99',
  },
  {
    id: '3',
    icon: { name: 'logo-html5',             color: '#E44D26', bg: '#E44D2618', size: 32 },
    title: 'HTML',
    subtitle: 'Web, Beginner',
    rightLabel: 'Free',
  },
  {
    id: '4',
    icon: { name: 'logo-css3',              color: '#264DE4', bg: '#264DE418', size: 32 },
    title: 'CSS',
    subtitle: 'Web, Beginner',
    rightLabel: 'Free',
  },
  {
    id: '5',
    icon: { name: 'phone-portrait-outline', color: '#61DAFB', bg: '#61DAFB18', size: 32 },
    title: 'React Native',
    subtitle: 'Mobile, Intermediate',
    rightLabel: '$12.99',
  },
];

// ── Screen ────────────────────────────────────────────────────────────────────

export default function FavouritesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() =>
    query.trim() === ''
      ? FAVOURITES
      : FAVOURITES.filter(c => c.title.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.sm }]}>
      <ScreenHeader title="Favourite" />


      {/* Search bar */}
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search favourites"
        style={styles.searchRow}
      />

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.lg }}
        renderItem={({ item, index }) => (
          <ListItem
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            rightLabel={item.rightLabel}
            showDivider={index < filtered.length - 1}
            onPress={() => router.push('/product-detail')}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={48} color={colors.neutral200} />
            <Text variant="body" color={colors.neutral400} style={{ marginTop: spacing.md }}>
              No favourites found
            </Text>
          </View>
        }
      />
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  searchRow: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
  },
});
