import React, { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors, spacing, radius, shadows } from '@/theme';

// ── Types ─────────────────────────────────────────────────────────────────────

type OptionState = 'default' | 'selected' | 'correct' | 'incorrect';

interface Option {
  id: string;
  label: string;
}

// ── Data ─────────────────────────────────────────────────────────────────────

const QUESTION = {
  text: 'Which hook is used to manage state in a React functional component?',
  chapter: 'React Hooks',
  options: [
    { id: 'A', label: 'useEffect' },
    { id: 'B', label: 'useState' },
    { id: 'C', label: 'useContext' },
    { id: 'D', label: 'useReducer' },
  ] as Option[],
  correctId: 'B',
  current: 3,
  total: 10,
};

// ── Option Card ───────────────────────────────────────────────────────────────

const optionConfig: Record<OptionState, {
  bg: string;
  border: string;
  labelColor: string;
  badgeBg: string;
  badgeBorder: string;
  icon?: 'checkmark' | 'close';
  iconColor?: string;
}> = {
  default: {
    bg: colors.white,
    border: colors.neutral200,
    labelColor: colors.neutral900,
    badgeBg: colors.white,
    badgeBorder: colors.neutral200,
  },
  selected: {
    bg: colors.primarySurface,
    border: colors.primary,
    labelColor: colors.neutral900,
    badgeBg: colors.primary,
    badgeBorder: colors.primary,
  },
  correct: {
    bg: colors.primarySurface,
    border: colors.primary,
    labelColor: colors.neutral900,
    badgeBg: colors.primary,
    badgeBorder: colors.primary,
    icon: 'checkmark',
    iconColor: colors.white,
  },
  incorrect: {
    bg: colors.errorSurface,
    border: colors.error,
    labelColor: colors.neutral900,
    badgeBg: colors.error,
    badgeBorder: colors.error,
    icon: 'close',
    iconColor: colors.white,
  },
};

function OptionCard({
  option,
  state,
  onPress,
}: {
  option: Option;
  state: OptionState;
  onPress: () => void;
}) {
  const cfg = optionConfig[state];

  return (
    <TouchableOpacity
      style={[styles.option, { backgroundColor: cfg.bg, borderColor: cfg.border }]}
      activeOpacity={0.75}
      onPress={onPress}
      disabled={state === 'correct' || state === 'incorrect'}
    >
      {/* Badge */}
      <View style={[styles.badge, { backgroundColor: cfg.badgeBg, borderColor: cfg.badgeBorder }]}>
        {cfg.icon ? (
          <Ionicons name={cfg.icon} size={16} color={cfg.iconColor} />
        ) : (
          <Text
            variant="bodyLg"
            color={state === 'selected' ? colors.white : colors.neutral900}
            style={styles.badgeLabel}
          >
            {option.id}
          </Text>
        )}
      </View>

      {/* Label */}
      <Text variant="bodyLg" color={cfg.labelColor} style={styles.optionLabel}>
        {option.label}
      </Text>
    </TouchableOpacity>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────

export default function QuizScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const progress = QUESTION.current / QUESTION.total;

  function getState(option: Option): OptionState {
    if (!revealed) {
      return selectedId === option.id ? 'selected' : 'default';
    }
    if (option.id === QUESTION.correctId) return 'correct';
    if (option.id === selectedId) return 'incorrect';
    return 'default';
  }

  function handleConfirm() {
    if (!revealed) {
      setRevealed(true);
    } else {
      // Navigate to next question
      setSelectedId(null);
      setRevealed(false);
    }
  }

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.sm }]}>
      {/* Header + Progress */}
      <View style={styles.progressRow}>
        <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={colors.neutral900} />
        </TouchableOpacity>
        <ProgressBar progress={progress} height={10} style={styles.progressBar} />
        <Text variant="caption" color={colors.neutral600} style={styles.progressLabel}>
          {QUESTION.current}/{QUESTION.total}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 100 }]}
      >
        {/* Question */}
        <View style={styles.questionCard}>
          <View style={styles.questionMeta}>
            <Text variant="caption" color={colors.primary} style={styles.questionLabel}>
              QUESTION {QUESTION.current}
            </Text>
            <View style={styles.metaDot} />
            <Text variant="caption" color={colors.neutral600}>
              {QUESTION.chapter}
            </Text>
          </View>
          <Text variant="h3" color={colors.neutral900} style={styles.questionText}>
            {QUESTION.text}
          </Text>
        </View>

        {/* Options */}
        <View style={styles.options}>
          {QUESTION.options.map(option => (
            <OptionCard
              key={option.id}
              option={option}
              state={getState(option)}
              onPress={() => !revealed && setSelectedId(option.id)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Bottom button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <Button
          label={revealed ? 'NEXT' : 'CHECK'}
          variant="primary"
          size="lg"
          style={styles.footerBtn}
          disabled={!selectedId}
          onPress={handleConfirm}
        />
      </View>
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBar: {
    flex: 1,
  },
  progressLabel: {
    minWidth: 28,
    textAlign: 'right',
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  questionCard: {
    backgroundColor: colors.neutral50,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.sm,
  },
  questionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  metaDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.neutral400,
  },
  questionLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
    letterSpacing: 1,
  },
  questionText: {
    lineHeight: 28,
  },
  options: {
    gap: spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: radius.xl,
    padding: spacing.md,
    gap: spacing.md,
    ...shadows.sm,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeLabel: {
    fontFamily: 'PlusJakartaSans_700Bold',
  },
  optionLabel: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_600SemiBold',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    ...shadows.md,
  },
  footerBtn: {
    width: '100%',
    borderRadius: radius.lg,
  },
});
