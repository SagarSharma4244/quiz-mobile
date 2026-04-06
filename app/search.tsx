import React, { useState, useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Text } from '@/components/ui/Text';
import { SearchBar } from '@/components/ui/SearchBar';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { colors, spacing, radius, shadows, fontFamily } from '@/theme';

// ── Data ─────────────────────────────────────────────────────────────────────

type Course = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
};

const COURSES: Course[] = [
  { id: '1', title: 'React JS',       subtitle: 'Frontend, Beginner',  price: '$9.99',  icon: 'logo-react',          iconColor: '#61DAFB' },
  { id: '2', title: 'JavaScript',     subtitle: 'Web, Beginner',       price: '$7.99',  icon: 'logo-javascript',     iconColor: '#F7DF1E' },
  { id: '3', title: 'HTML',           subtitle: 'Web, Beginner',       price: 'Free',   icon: 'logo-html5',          iconColor: '#E44D26' },
  { id: '4', title: 'CSS',            subtitle: 'Web, Beginner',       price: 'Free',   icon: 'logo-css3',           iconColor: '#264DE4' },
  { id: '5', title: 'React Native',   subtitle: 'Mobile, Intermediate',price: '$12.99', icon: 'phone-portrait-outline', iconColor: '#61DAFB' },
  { id: '6', title: 'Python',         subtitle: 'Backend, Beginner',   price: '$9.99',  icon: 'terminal-outline',    iconColor: '#3776AB' },
  { id: '7', title: 'Angular',        subtitle: 'Frontend, Advanced',  price: '$11.99', icon: 'logo-angular',        iconColor: '#DD0031' },
  { id: '8', title: 'Tailwind CSS',   subtitle: 'Web, Beginner',       price: '$6.99',  icon: 'color-palette-outline',iconColor: '#38BDF8' },
  { id: '9', title: '.NET',           subtitle: 'Backend, Intermediate',price: '$13.99',icon: 'code-slash-outline',  iconColor: '#512BD4' },
];

// ── Course Card ───────────────────────────────────────────────────────────────

function CourseCard({ item, cardWidth, onPress }: { item: Course; cardWidth: number; onPress: () => void }) {
  return (
    <TouchableOpacity style={[styles.card, { width: cardWidth }]} activeOpacity={0.8} onPress={onPress}>
      {/* Icon image area */}
      <View style={styles.imageArea}>
        <View style={[styles.iconCircle, { backgroundColor: item.iconColor + '18' }]}>
          <Ionicons name={item.icon} size={52} color={item.iconColor} />
        </View>
      </View>

      {/* Info */}
      <Text variant="bodyLg" color={colors.neutral900} style={styles.cardTitle} numberOfLines={1}>
        {item.title}
      </Text>
      <Text variant="caption" color={colors.neutral600} style={styles.cardSubtitle} numberOfLines={1}>
        {item.subtitle}
      </Text>

    </TouchableOpacity>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const router = useRouter();
  const [query, setQuery] = useState('');

  const CARD_GAP = spacing.md;
  const HORIZONTAL_PADDING = spacing.lg;
  const cardWidth = (width - HORIZONTAL_PADDING * 2 - CARD_GAP) / 2;

  const filtered = useMemo(() =>
    query.trim() === ''
      ? COURSES
      : COURSES.filter(c => c.title.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.sm }]}>
      <ScreenHeader title="Search" style={{ marginBottom: spacing.sm }} />
      {/* Search bar row */}
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search courses"
        rightIcon="options-outline"
        style={styles.searchRow}
      />

      {/* Results */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + spacing.lg },
        ]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CourseCard item={item} cardWidth={cardWidth} onPress={() => router.push('/product-detail')} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color={colors.neutral200} />
            <Text variant="body" color={colors.neutral400} style={{ marginTop: spacing.md }}>
              No courses found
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
  list: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  row: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    ...shadows.sm,
    borderWidth: 1,
    borderColor: colors.neutral100,
  },
  imageArea: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: fontFamily.bold,
    marginBottom: 2,
  },
  cardSubtitle: {
    marginBottom: spacing.md,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
});
