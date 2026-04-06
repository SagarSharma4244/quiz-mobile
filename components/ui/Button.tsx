import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
  TextStyle,
} from 'react-native';

import { colors, layout, radius, textStyles, spacing } from '@/theme';
import { Text } from '@/components/ui/Text';

// ── Types ────────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
}

// ── Token maps ───────────────────────────────────────────────────────────────

const variantContainerStyles: Record<ButtonVariant, ViewStyle> = {
  primary: {
    backgroundColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.secondary,
  },
  outline: {
    backgroundColor: colors.transparent,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ghost: {
    backgroundColor: colors.transparent,
  },
};

const variantLabelColors: Record<ButtonVariant, string> = {
  primary:   colors.white,
  secondary: colors.white,
  outline:   colors.primary,
  ghost:     colors.primary,
};

const sizeContainerStyles: Record<ButtonSize, ViewStyle> = {
  sm: { height: layout.buttonHeightSm, paddingHorizontal: spacing.md },
  md: { height: layout.buttonHeightMd, paddingHorizontal: spacing.lg },
  lg: { height: layout.buttonHeightLg, paddingHorizontal: spacing.xl },
};

// ── Component ────────────────────────────────────────────────────────────────

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const containerStyle: ViewStyle[] = [
    styles.base,
    variantContainerStyles[variant],
    sizeContainerStyles[size],
    isDisabled ? styles.disabledContainer : undefined,
    style as ViewStyle,
  ].filter(Boolean) as ViewStyle[];

  const resolvedLabelColor: string = isDisabled
    ? colors.neutral400
    : variantLabelColors[variant];

  const indicatorColor: string = isDisabled
    ? colors.neutral400
    : variantLabelColors[variant];

  return (
    <TouchableOpacity
      style={containerStyle}
      disabled={isDisabled}
      activeOpacity={0.75}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={indicatorColor} />
      ) : (
        <Text
          variant="caption"
          color={resolvedLabelColor}
          style={styles.label as TextStyle}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  disabledContainer: {
    backgroundColor: colors.neutral200,
    borderWidth: 0,
  },
  label: {
    ...textStyles.buttonLabel,
  } as TextStyle,
});

export default Button;
