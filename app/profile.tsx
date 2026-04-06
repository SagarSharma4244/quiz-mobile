import React from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Text } from '@/components/ui/Text';
import { ListItem } from '@/components/ui/ListItem';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { colors, spacing, radius, shadows, fontFamily } from '@/theme';

// ── Menu config ───────────────────────────────────────────────────────────────

const MENU_ITEMS = [
  { id: '1', label: 'My Courses',       icon: 'bag-outline'           },
  { id: '2', label: 'My Details',       icon: 'card-outline'          },
  { id: '3', label: 'Achievements',     icon: 'trophy-outline'        },
  { id: '4', label: 'Payment Methods',  icon: 'card-outline'          },
  { id: '5', label: 'Promo Code',       icon: 'pricetag-outline'      },
  { id: '6', label: 'Notifications',    icon: 'notifications-outline' },
  { id: '7', label: 'Help',             icon: 'help-circle-outline'   },
  { id: '8', label: 'About',            icon: 'information-circle-outline' },
] as const;

// ── Screen ────────────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Profile" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
      >
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarWrap}>
            <Image
              source={require('@/assets/images/icon.png')}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text variant="h3" style={styles.name}>Alex Johnson</Text>
              <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="pencil-outline" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>
            <Text variant="body" color={colors.neutral600}>alex.johnson@gmail.com</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Menu items */}
        {MENU_ITEMS.map((item, index) => (
          <ListItem
            key={item.id}
            icon={{
              name: item.icon,
              color: colors.neutral900,
              bg: 'transparent',
              size: 22,
            }}
            title={item.label}
            showDivider={index < MENU_ITEMS.length - 1}
            onPress={() => {}}
          />
        ))}

        <View style={styles.divider} />

        {/* Log Out */}
        <TouchableOpacity
          style={styles.logoutBtn}
          activeOpacity={0.8}
          onPress={() => router.replace('/sign-in')}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.primary} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>


    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  avatarWrap: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    overflow: 'hidden',
    ...shadows.sm,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: 4,
  },
  name: {
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral200,
    marginHorizontal: spacing.lg,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.neutral100,
    gap: spacing.sm,
  },
  logoutText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    color: colors.primary,
  },
});
