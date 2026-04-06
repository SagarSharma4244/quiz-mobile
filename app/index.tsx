import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Svg, { Ellipse, Circle, G } from 'react-native-svg';

import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors, spacing, radius, shadows, fontFamily } from '@/theme';

// ── React Logo (reused from product-detail) ───────────────────────────────────

function ReactLogo({ size = 80 }: { size?: number }) {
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

// ── Screen ────────────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + spacing.lg, paddingBottom: insets.bottom + 90 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text variant="caption" color={colors.neutral600}>Good morning 👋</Text>
            <Text variant="h2" style={styles.greeting}>Ready to learn?</Text>
          </View>
          <TouchableOpacity
            style={styles.signInBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/profile')}
          >
            <Ionicons name="person-outline" size={20} color={colors.neutral900} />
          </TouchableOpacity>
        </View>

        {/* Featured course card */}
        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.85}
          onPress={() => router.push('/product-detail')}
        >
          <View style={styles.featuredContent}>
            <Text variant="caption" color={colors.primary} style={styles.featuredLabel}>
              FEATURED COURSE
            </Text>
            <Text variant="h3" style={styles.featuredTitle}>React JS</Text>
            <Text variant="body" color={colors.neutral600} style={styles.featuredDesc}>
              Learn components, hooks, and state management.
            </Text>
            <Button
              label="Start Learning"
              variant="primary"
              size="sm"
              style={styles.featuredBtn}
              onPress={() => router.push('/product-detail')}
            />
          </View>
          <View style={styles.featuredLogo}>
            <ReactLogo size={100} />
          </View>
        </TouchableOpacity>

        {/* Continue Learning */}
        <Text variant="h3" style={styles.sectionTitle}>Continue Learning</Text>
        <View style={styles.continueCard}>
          <View style={styles.continueIcon}>
            <Ionicons name="logo-react" size={28} color="#61DAFB" />
          </View>
          <View style={styles.continueInfo}>
            <Text variant="bodyLg" color={colors.neutral900} style={{ fontFamily: fontFamily.bold }}>
              React JS
            </Text>
            <Text variant="caption" color={colors.neutral600} style={{ marginBottom: spacing.sm }}>
              3 of 10 questions completed
            </Text>
            <ProgressBar progress={0.3} height={6} />
          </View>
        </View>

        {/* Quick links */}
        <Text variant="h3" style={styles.sectionTitle}>Explore</Text>
        <View style={styles.quickLinks}>
          <TouchableOpacity style={styles.quickCard} activeOpacity={0.8} onPress={() => router.push('/search')}>
            <View style={[styles.quickIcon, { backgroundColor: colors.primarySurface }]}>
              <Ionicons name="search-outline" size={24} color={colors.primary} />
            </View>
            <Text variant="body" color={colors.neutral900} style={{ fontFamily: fontFamily.semiBold, marginTop: spacing.sm }}>
              Search
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} activeOpacity={0.8} onPress={() => router.push('/favourites')}>
            <View style={[styles.quickIcon, { backgroundColor: colors.errorSurface }]}>
              <Ionicons name="heart-outline" size={24} color={colors.error} />
            </View>
            <Text variant="body" color={colors.neutral900} style={{ fontFamily: fontFamily.semiBold, marginTop: spacing.sm }}>
              Favourites
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickCard} activeOpacity={0.8} onPress={() => router.push('/quiz')}>
            <View style={[styles.quickIcon, { backgroundColor: colors.accentSurface }]}>
              <Ionicons name="flash-outline" size={24} color={colors.accent} />
            </View>
            <Text variant="body" color={colors.neutral900} style={{ fontFamily: fontFamily.semiBold, marginTop: spacing.sm }}>
              Quiz
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom nav */}
      <View style={[styles.bottomNav, { paddingBottom: insets.bottom + spacing.sm }]}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={22} color={colors.primary} />
          <Text variant="caption" color={colors.primary} style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/search')}>
          <Ionicons name="search-outline" size={22} color={colors.neutral400} />
          <Text variant="caption" color={colors.neutral400} style={styles.navLabel}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/favourites')}>
          <Ionicons name="heart-outline" size={22} color={colors.neutral400} />
          <Text variant="caption" color={colors.neutral400} style={styles.navLabel}>Favourites</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={22} color={colors.neutral400} />
          <Text variant="caption" color={colors.neutral400} style={styles.navLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.neutral50,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontFamily: 'PlusJakartaSans_700Bold',
    marginTop: 2,
  },
  signInBtn: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  featuredCard: {
    backgroundColor: colors.neutral900,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  featuredContent: {
    flex: 1,
  },
  featuredLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    letterSpacing: 1,
    marginBottom: spacing.xs,
    color: '#61DAFB',
  },
  featuredTitle: {
    color: colors.white,
    fontFamily: 'PlusJakartaSans_700Bold',
    marginBottom: spacing.xs,
  },
  featuredDesc: {
    color: colors.neutral400,
    marginBottom: spacing.md,
  },
  featuredBtn: {
    alignSelf: 'flex-start',
    borderRadius: radius.lg,
  },
  featuredLogo: {
    marginLeft: spacing.sm,
    opacity: 0.9,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    marginBottom: spacing.md,
  },
  continueCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  continueIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.lg,
    backgroundColor: '#61DAFB18',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueInfo: {
    flex: 1,
  },
  quickLinks: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  quickCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  quickIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    flexDirection: 'row',
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    ...shadows.md,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  navLabel: {
    fontFamily: fontFamily.medium,
  },
});
