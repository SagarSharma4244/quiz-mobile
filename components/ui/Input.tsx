import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { colors, layout, radius, spacing, textStyles } from '@/theme';
import { Text } from '@/components/ui/Text';

// ── Types ────────────────────────────────────────────────────────────────────

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// ── Component ────────────────────────────────────────────────────────────────

export function Input({
  label,
  error,
  placeholder,
  leftIcon,
  rightIcon,
  style,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const borderColor = error
    ? colors.error
    : isFocused
    ? colors.primary
    : colors.neutral200;

  const containerStyle: ViewStyle[] = [
    styles.inputContainer,
    { borderColor },
  ];

  return (
    <View style={styles.wrapper}>
      {label ? (
        <Text
          variant="body"
          style={styles.label as TextStyle}
        >
          {label}
        </Text>
      ) : null}

      <View style={containerStyle}>
        {leftIcon ? (
          <View style={styles.iconLeft}>{leftIcon}</View>
        ) : null}

        <TextInput
          style={[
            styles.input,
            leftIcon ? styles.inputWithLeftIcon : undefined,
            rightIcon ? styles.inputWithRightIcon : undefined,
            style as TextStyle,
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.neutral400}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />

        {rightIcon ? (
          <View style={styles.iconRight}>{rightIcon}</View>
        ) : null}
      </View>

      {error ? (
        <Text
          variant="caption"
          color={colors.error}
          style={styles.errorText as TextStyle}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────

const ICON_SLOT = spacing.lg + spacing.xs; // 24 + 4 = 28 — icon width + gap

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    ...textStyles.inputLabel,
    marginBottom: spacing.xs,
  } as TextStyle,
  inputContainer: {
    height: layout.inputHeight,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  input: {
    flex: 1,
    height: '100%',
    paddingHorizontal: spacing.md,
    ...textStyles.body,
    color: colors.neutral900,
  } as TextStyle,
  inputWithLeftIcon: {
    paddingLeft: spacing.xs,
  },
  inputWithRightIcon: {
    paddingRight: spacing.xs,
  },
  iconLeft: {
    paddingLeft: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconRight: {
    paddingRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    marginTop: spacing.xs,
  } as TextStyle,
});

export default Input;
