import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import appIcon from '../../assets/images/app-icon.png';

import { nyayaColors } from '../theme/colors';
import { nyayaSpacing } from '../theme/spacing';
import { nyayaTypography } from '../theme/typography';

type Props = {
  size?: number;
  showWordmark?: boolean;
};

export function BrandMark({
  size = 170,
  showWordmark = true,
}: Props) {
  return (
    <View style={styles.container}>
      <Image
        source={appIcon}
        style={{
          width: size,
          height: size,
        }}
        resizeMode="contain"
      />

      {showWordmark && (
        <>
          <Text style={styles.title}>NYAYA AI</Text>

          <Text style={styles.tagline}>
            JUSTICE MADE SIMPLE
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    marginTop: nyayaSpacing.md,
    color: nyayaColors.light.text,
    fontSize: 42,
    fontWeight: "700",
    letterSpacing: 6,
    fontFamily: nyayaTypography.fontFamily.bold,
  },

  tagline: {
    marginTop: 8,
    color: "#B8C0D8",
    fontSize: 18,
    letterSpacing: 4,
    fontFamily: nyayaTypography.fontFamily.medium,
  },
});
