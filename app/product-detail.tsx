import React, { useState, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import Svg, { Ellipse, Circle, G } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { colors, spacing, radius, shadows, layout } from '@/theme';

// ── React Logo ────────────────────────────────────────────────────────────────

function ReactLogo({ size = 200 }: { size?: number }) {
  const rx = size * 0.46;
  const ry = size * 0.18;
  const stroke = '#61DAFB';
  const sw = size * 0.028;
  const cx = size / 2;
  const cy = size / 2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <G fill="none" stroke={stroke} strokeWidth={sw}>
        <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
        <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} rotation={60} originX={cx} originY={cy} />
        <Ellipse cx={cx} cy={cy} rx={rx} ry={ry} rotation={120} originX={cx} originY={cy} />
      </G>
      <Circle cx={cx} cy={cy} r={size * 0.055} fill={stroke} />
    </Svg>
  );
}

// ── Pagination dots ───────────────────────────────────────────────────────────

function PaginationDots({ total, active }: { total: number; active: number }) {
  return (
    <View style={styles.dots}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === active ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

// ── Star Rating ───────────────────────────────────────────────────────────────

function StarRating({ rating = 5, max = 5 }: { rating?: number; max?: number }) {
  return (
    <View style={styles.stars}>
      {Array.from({ length: max }).map((_, i) => (
        <Ionicons
          key={i}
          name={i < rating ? 'star' : 'star-outline'}
          size={16}
          color={i < rating ? '#F3603F' : colors.neutral200}
          style={{ marginRight: 2 }}
        />
      ))}
    </View>
  );
}

// ── Row Item (Nutritions / Review) ────────────────────────────────────────────

function InfoRow({
  label,
  badge,
  rating,
}: {
  label: string;
  badge?: string;
  rating?: number;
}) {
  return (
    <TouchableOpacity style={styles.infoRow} activeOpacity={0.7}>
      <Text variant="bodyLg" color={colors.neutral900} style={[styles.infoLabel, { fontFamily: 'PlusJakartaSans_700Bold' }]}>{label}</Text>
      <View style={styles.infoRight}>
        {badge && (
          <View style={styles.badge}>
            <Text variant="caption" color={colors.neutral600}>{badge}</Text>
          </View>
        )}
        {rating !== undefined && <StarRating rating={rating} />}
        <Ionicons name="chevron-forward" size={20} color={colors.neutral600} />
      </View>
    </TouchableOpacity>
  );
}

// ── Chapter Item ──────────────────────────────────────────────────────────────

const CHAPTERS = [
  { id: '1', title: 'Introduction to React',       duration: '5 min',  locked: false },
  { id: '2', title: 'Components & JSX',             duration: '8 min',  locked: false },
  { id: '3', title: 'Props & State',                duration: '10 min', locked: false },
  { id: '4', title: 'useEffect & Lifecycle',        duration: '12 min', locked: true  },
  { id: '5', title: 'React Hooks Deep Dive',        duration: '15 min', locked: true  },
  { id: '6', title: 'Context API',                  duration: '10 min', locked: true  },
  { id: '7', title: 'Performance Optimisation',     duration: '14 min', locked: true  },
];

function ChapterItem({
  index,
  title,
  duration,
  locked,
  showDivider,
}: {
  index: number;
  title: string;
  duration: string;
  locked: boolean;
  showDivider: boolean;
}) {
  return (
    <>
      <TouchableOpacity style={styles.chapterRow} activeOpacity={locked ? 1 : 0.7}>
        <View style={[styles.chapterIndex, locked && styles.chapterIndexLocked]}>
          <Text variant="caption" color={locked ? colors.neutral400 : colors.primary} style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
            {String(index).padStart(2, '0')}
          </Text>
        </View>
        <View style={styles.chapterInfo}>
          <Text variant="body" color={locked ? colors.neutral400 : colors.neutral900} style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>
            {title}
          </Text>
          <Text variant="caption" color={colors.neutral400} style={{ marginTop: 2 }}>
            {duration}
          </Text>
        </View>
        <Ionicons
          name={locked ? 'lock-closed-outline' : 'play-circle-outline'}
          size={22}
          color={locked ? colors.neutral300 : colors.primary}
        />
      </TouchableOpacity>
      {showDivider && <View style={styles.chapterDivider} />}
    </>
  );
}

// ── Npm Stat Card ─────────────────────────────────────────────────────────────

function NpmStat({ label, value, icon }: { label: string; value: string; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.npmCard}>
      <Ionicons name={icon} size={20} color={colors.primary} />
      <Text variant="caption" color={colors.neutral600} style={{ marginTop: 6 }}>{label}</Text>
      <Text variant="bodyLg" color={colors.neutral900} style={{ marginTop: 2 }}>{value}</Text>
    </View>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────

type NpmData = {
  version: string;
  license: string;
  weeklyDownloads: string;
  openIssues: string;
};

export default function ProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [detailExpanded, setDetailExpanded] = useState(true);
  const [chaptersExpanded, setChaptersExpanded] = useState(true);
  const [npm, setNpm] = useState<NpmData | null>(null);
  const [npmLoading, setNpmLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('https://registry.npmjs.org/react/latest').then(r => r.json()),
      fetch('https://api.npmjs.org/downloads/point/last-week/react').then(r => r.json()),
    ])
      .then(([pkg, dl]) => {
        setNpm({
          version: pkg.version,
          license: pkg.license,
          weeklyDownloads: Number(dl.downloads).toLocaleString(),
          openIssues: pkg.bugs?.url ? 'github.com/facebook/react' : '—',
        });
      })
      .catch(() => setNpm(null))
      .finally(() => setNpmLoading(false));
  }, []);

  const imageSize = width - spacing.lg * 2;
  const scrollY = useRef(new Animated.Value(0)).current;
  // Title fades in after scrolling past the image card (~imageSize + padding)
  const TITLE_THRESHOLD = imageSize * 0.6;
  const titleOpacity = scrollY.interpolate({
    inputRange: [TITLE_THRESHOLD, TITLE_THRESHOLD + 40],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.screen, { backgroundColor: colors.white }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={colors.neutral900} />
        </TouchableOpacity>
        <Animated.Text
          style={[styles.headerTitle, { opacity: titleOpacity }]}
          numberOfLines={1}
        >
          React JS
        </Animated.Text>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <Ionicons name="share-outline" size={22} color={colors.neutral900} />
        </TouchableOpacity>
      </View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
      >
        {/* Image Card */}
        <View style={[styles.imageCard, { marginHorizontal: spacing.lg, width: imageSize }]}>
          <View style={styles.logoContainer}>
            <ReactLogo size={imageSize * 0.55} />
          </View>
          <PaginationDots total={3} active={0} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title row */}
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text variant="h2" style={styles.productName}>React JS</Text>
              <Text variant="body" color={colors.neutral600} style={{ marginTop: 4 }}>
                Frontend Framework
              </Text>
            </View>
            <TouchableOpacity style={styles.favoriteBtn} activeOpacity={0.7}>
              <Ionicons name="heart-outline" size={22} color={colors.neutral600} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Product Detail */}
          <TouchableOpacity
            style={styles.sectionHeader}
            activeOpacity={0.7}
            onPress={() => setDetailExpanded(v => !v)}
          >
            <Text variant="bodyLg" color={colors.neutral900} style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>Course Detail</Text>
            <Ionicons
              name={detailExpanded ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.neutral900}
            />
          </TouchableOpacity>
          {detailExpanded && (
            <Text variant="body" color={colors.neutral600} style={styles.detailText}>
              React JS is a JavaScript library for building user interfaces. Learn components, hooks, state management, and how to build fast, interactive web apps.
            </Text>
          )}

          <View style={styles.divider} />

          {/* Nutritions */}
          <InfoRow label="Prerequisites" badge="Beginner" />

          <View style={styles.divider} />

          {/* Review */}
          <InfoRow label="Review" rating={4} />

          <View style={styles.divider} />

          {/* Chapters */}
          <TouchableOpacity
            style={styles.sectionHeader}
            activeOpacity={0.7}
            onPress={() => setChaptersExpanded(v => !v)}
          >
            <Text variant="bodyLg" color={colors.neutral900} style={{ fontFamily: 'PlusJakartaSans_700Bold' }}>Chapters</Text>
            <Ionicons
              name={chaptersExpanded ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.neutral900}
            />
          </TouchableOpacity>
          {chaptersExpanded && (
            <View style={styles.chaptersCard}>
              {CHAPTERS.map((ch, i) => (
                <ChapterItem
                  key={ch.id}
                  index={i + 1}
                  title={ch.title}
                  duration={ch.duration}
                  locked={ch.locked}
                  showDivider={i < CHAPTERS.length - 1}
                />
              ))}
            </View>
          )}

          <View style={styles.divider} />

          {/* npm Stats */}
          <Text variant="bodyLg" color={colors.neutral900} style={{ fontFamily: 'PlusJakartaSans_700Bold', marginBottom: spacing.md }}>npm Stats</Text>
          {npmLoading ? (
            <ActivityIndicator color={colors.primary} style={{ marginVertical: spacing.md }} />
          ) : npm ? (
            <View style={styles.npmGrid}>
              <NpmStat label="Latest Version" value={`v${npm.version}`} icon="cube-outline" />
              <NpmStat label="Weekly Downloads" value={npm.weeklyDownloads} icon="download-outline" />
            </View>
          ) : (
            <Text variant="body" color={colors.neutral400}>Could not load npm data.</Text>
          )}
        </View>
      </Animated.ScrollView>

      {/* Add To Basket */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: insets.bottom + spacing.md,
            paddingHorizontal: spacing.lg,
          },
        ]}
      >
        <Button label="Start Learning" variant="primary" size="lg" style={styles.basketBtn} onPress={() => router.push('/quiz')} />
      </View>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 16,
    color: colors.neutral900,
    paddingHorizontal: spacing.sm,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  dots: {
    flexDirection: 'row',
    marginTop: spacing.md,
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: radius.full,
  },
  dotActive: {
    width: 20,
    backgroundColor: colors.primary,
  },
  dotInactive: {
    width: 6,
    backgroundColor: colors.neutral200,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  productName: {
    flexShrink: 1,
  },
  favoriteBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral200,
    marginVertical: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  detailText: {
    marginTop: spacing.sm,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.xs,
  },
  infoLabel: {
    flex: 1,
  },
  infoRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.sm,
    backgroundColor: colors.neutral100,
    borderWidth: 1,
    borderColor: colors.neutral200,
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chaptersCard: {
    backgroundColor: colors.neutral50,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.neutral200,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: spacing.md,
  },
  chapterIndex: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterIndexLocked: {
    backgroundColor: colors.neutral100,
  },
  chapterInfo: {
    flex: 1,
  },
  chapterDivider: {
    height: 1,
    backgroundColor: colors.neutral200,
    marginHorizontal: spacing.md,
  },
  npmGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  npmCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.neutral50,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.neutral200,
    padding: spacing.md,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingTop: spacing.md,
    ...shadows.md,
  },
  basketBtn: {
    width: '100%',
    borderRadius: radius.lg,
  },
});
