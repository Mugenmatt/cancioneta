import { useCallback, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { AppText } from '@/design/components/Text';
import { Button } from '@/design/components/Button';
import { Screen } from '@/design/components/Screen';
import { Motif } from '@/design/components/Motif';
import { SectionLabel } from '@/design/components/Primitives';
import { useCoreTheme } from '@/design/ThemeProvider';
import { alpha, contentWidth, fontSizes, fonts, letterSpacing, lineHeights, minTouch, radii, spacing } from '@/design/tokens';
import { gameThemes } from '@/design/themes';
import { FLOW_CARD_WIDTH, flowScrollOffset, nearestFlowIndex } from '@/design/flowRail';
import { APP_META } from '@/content/app';
import { HOME_TEXT } from '@/content/home';
import { GAME_REGISTRY, type GameMeta } from '@/games/registry';
import { randomService } from '@/services/random/RandomService';

let lastHomeGameId: string | null = null;

function pickRandomGame(excludeId: string | null): GameMeta {
  const pool = excludeId ? GAME_REGISTRY.filter((game) => game.id !== excludeId) : GAME_REGISTRY;
  return randomService.pickOne(pool.length > 0 ? pool : GAME_REGISTRY) ?? GAME_REGISTRY[0];
}

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useCoreTheme();
  const [today, setToday] = useState<GameMeta>(() => pickRandomGame(null));
  const [flowIndex, setFlowIndex] = useState(0);
  const flowRef = useRef<ScrollViewInstance>(null);

  const moveFlow = useCallback((direction: -1 | 1) => {
    const next = Math.max(0, Math.min(HOME_TEXT.flow.length - 1, flowIndex + direction));
    if (next === flowIndex) return;
    setFlowIndex(next);
    flowRef.current?.scrollTo({ x: flowScrollOffset(next), animated: true });
  }, [flowIndex]);

  const openRandomGame = useCallback(() => {
    const next = pickRandomGame(lastHomeGameId);
    lastHomeGameId = next.id;
    setToday(next);
    router.push(`/juego/${next.id}`);
  }, [router]);

  useFocusEffect(
    useCallback(() => {
      const next = pickRandomGame(lastHomeGameId);
      lastHomeGameId = next.id;
      setToday(next);
    }, []),
  );

  const theme = gameThemes[today.themeId] ?? gameThemes.g01;

  return (
    <Screen scroll contentStyle={{ paddingTop: spacing.md }}>
      <View style={styles.brandRow}>
        <View>
          <AppText variant="label" color={colors.accentCore}>{APP_META.name}</AppText>
          <AppText variant="caption" color={colors.textMuted}>{HOME_TEXT.tagline}</AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={HOME_TEXT.settings}
          onPress={() => router.push('/ajustes')}
          style={[styles.settings, { borderColor: colors.lineSubtle }]}
        >
          <Feather name="settings" size={18} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View style={[styles.hero, { backgroundColor: theme.bg, borderColor: alpha(theme.accent, 0.3) }]}>
        <Motif theme={theme} />
        <View style={styles.heroInner}>
          <AppText variant="label" color={theme.accentText}>{HOME_TEXT.heroLabel}</AppText>
          <AppText style={[styles.heroTitle, { color: theme.ink }]}>
            {HOME_TEXT.heroTitle}
          </AppText>
          <AppText style={[styles.heroBody, { color: theme.inkSoft }]}>
            {HOME_TEXT.heroBody}
          </AppText>
          <View style={styles.heroActions}>
            <Button
              label={HOME_TEXT.openNotebook}
              onPress={() => router.push('/escribir')}
              accent={theme.accent}
              accentInk={theme.accentInk}
            />
            <View style={{ width: spacing.sm }} />
            <Button
              label={HOME_TEXT.rollChords}
              tone="secondary"
              onPress={() => router.push('/acordes')}
              accent={theme.accentText}
              accentInk={theme.accentInk}
            />
          </View>
        </View>
      </View>

      <View style={styles.flowSection}>
        <View style={styles.flowHead}>
          <SectionLabel color={colors.textMuted}>{HOME_TEXT.flowTitle}</SectionLabel>
          <View style={styles.flowControls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={HOME_TEXT.flowPrevious}
              accessibilityState={{ disabled: flowIndex === 0 }}
              disabled={flowIndex === 0}
              onPress={() => moveFlow(-1)}
              style={({ pressed }) => [
                styles.flowButton,
                { borderColor: colors.lineSubtle, backgroundColor: colors.bgRaised, opacity: flowIndex === 0 ? 0.4 : 1 },
                pressed && flowIndex > 0 && { opacity: 0.7 },
              ]}
            >
              <Feather name="chevron-left" size={fontSizes.small} color={colors.textPrimary} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={HOME_TEXT.flowNext}
              accessibilityState={{ disabled: flowIndex === HOME_TEXT.flow.length - 1 }}
              disabled={flowIndex === HOME_TEXT.flow.length - 1}
              onPress={() => moveFlow(1)}
              style={({ pressed }) => [
                styles.flowButton,
                { borderColor: colors.lineSubtle, backgroundColor: colors.bgRaised, opacity: flowIndex === HOME_TEXT.flow.length - 1 ? 0.4 : 1 },
                pressed && flowIndex < HOME_TEXT.flow.length - 1 && { opacity: 0.7 },
              ]}
            >
              <Feather name="chevron-right" size={fontSizes.small} color={colors.textPrimary} />
            </Pressable>
          </View>
        </View>
        <ScrollView
          ref={flowRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flowRail}
          onScroll={(event) => {
            const next = nearestFlowIndex(event.nativeEvent.contentOffset.x, HOME_TEXT.flow.length);
            setFlowIndex((current) => (current === next ? current : next));
          }}
        >
          {HOME_TEXT.flow.map((step, index) => (
            <View key={step.number} style={styles.flowItem}>
              {index > 0 ? (
                <Feather name="arrow-right" size={fontSizes.small} color={colors.textMuted} />
              ) : null}
              <View style={[styles.flowCard, { backgroundColor: colors.bgRaised, borderColor: colors.lineSubtle }]}>
                <View style={[styles.flowNumber, { backgroundColor: colors.accentSoft }]}>
                  <AppText variant="caption" color={colors.accentCore} style={{ fontFamily: fonts.sansBold }}>
                    {step.number}
                  </AppText>
                </View>
                <AppText variant="caption" color={colors.textPrimary} style={{ fontFamily: fonts.sansSemiBold, marginTop: spacing.sm }}>
                  {step.label}
                </AppText>
                <AppText variant="caption" color={colors.textMuted} style={{ marginTop: spacing.xxs }}>
                  {step.body}
                </AppText>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <SectionLabel color={colors.textMuted}>{HOME_TEXT.dailySection}</SectionLabel>
        <Button
          label={HOME_TEXT.dailyAction}
          onPress={openRandomGame}
          accent={theme.accent}
          accentInk={theme.accentInk}
        />
      </View>

      <View style={[styles.privacy, { borderColor: colors.lineSubtle }]}>
        <Feather name="shield" size={18} color={colors.accentCore} />
        <View style={{ flex: 1, marginLeft: spacing.sm }}>
          <AppText variant="caption" color={colors.textPrimary} style={{ fontFamily: fonts.sansSemiBold }}>
            {HOME_TEXT.privacyTitle}
          </AppText>
          <AppText variant="caption" color={colors.textMuted} style={{ marginTop: 2 }}>
            {HOME_TEXT.privacyBody}
          </AppText>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.lg },
  settings: { width: minTouch, height: minTouch, borderRadius: minTouch / 2, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { borderRadius: radii.card, borderWidth: 1, overflow: 'hidden', minHeight: 330 },
  heroInner: { padding: spacing.lg, paddingTop: spacing.xl, flex: 1, justifyContent: 'flex-end' },
  heroTitle: { fontFamily: fonts.display, fontSize: fontSizes.display, lineHeight: fontSizes.display * lineHeights.tight, letterSpacing: letterSpacing.display, marginTop: spacing.sm },
  heroBody: { fontFamily: fonts.serif, fontSize: fontSizes.body, lineHeight: fontSizes.body * lineHeights.reading, marginTop: spacing.sm, maxWidth: contentWidth.reading / 2 },
  heroActions: { flexDirection: 'row', marginTop: spacing.lg, flexWrap: 'wrap', gap: spacing.sm },
  flowSection: { marginTop: spacing.lg },
  flowHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  flowControls: { flexDirection: 'row', gap: spacing.xs },
  flowButton: { width: minTouch, height: minTouch, borderRadius: radii.chip, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  flowRail: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingRight: spacing.md },
  flowItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  flowCard: { width: FLOW_CARD_WIDTH, minHeight: minTouch * 3, borderWidth: 1, borderRadius: radii.card, padding: spacing.md },
  flowNumber: { width: minTouch, height: minTouch, borderRadius: radii.chip, alignItems: 'center', justifyContent: 'center' },
  section: { marginTop: spacing.xl },
  privacy: { flexDirection: 'row', alignItems: 'flex-start', borderWidth: 1, borderRadius: radii.card, padding: spacing.md, marginTop: spacing.xl },
});
