import React from 'react';
import { Text as RNText, TextProps, TextStyle } from 'react-native';

import { colors, textStyles } from '@/theme';

// ── Types ────────────────────────────────────────────────────────────────────

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'subtitle'
  | 'bodyLg'
  | 'body'
  | 'caption'
  | 'overline';

export interface ThemedTextProps extends TextProps {
  /** Maps directly to a pre-composed style from theme.textStyles */
  variant?: TextVariant;
  /** Optional color override — must be a value from theme.colors */
  color?: string;
}

// ── Component ────────────────────────────────────────────────────────────────

export function Text({
  variant = 'body',
  color,
  style,
  children,
  ...rest
}: ThemedTextProps) {
  const variantStyle: TextStyle = textStyles[variant] as TextStyle;

  const colorOverride: TextStyle | undefined = color ? { color } : undefined;

  return (
    <RNText
      style={[variantStyle, colorOverride, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
}

export default Text;
