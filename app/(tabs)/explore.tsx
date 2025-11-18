import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';

const focusAreas = [
  {
    id: 'focus-ops',
    title: 'Оперативність',
    desc: 'Симулюй push-апдейти та оптимістичні оновлення списку доставок.',
    icon: 'flash-outline',
    bg: '#fff7ed',
  },
  {
    id: 'focus-sensors',
    title: 'Сенсори',
    desc: 'Підключи expo-location і компас, щоб бачити рух кур’єра.',
    icon: 'compass-outline',
    bg: '#ecfccb',
  },
  {
    id: 'focus-team',
    title: 'Командна робота',
    desc: 'Відпрацюй обмін даними між кур’єром і баристою через WebSocket mock.',
    icon: 'people-outline',
    bg: '#e0f2fe',
  },
];

const labs = [
  {
    id: 'lab-route',
    title: 'Live-route трекер',
    summary: 'Побудуй екран, який малює усі відвідані точки на мапі та показує ETA.',
    tags: ['expo-location', 'Polyline', 'Persisted state'],
    steps: [
      'Запроси доступ до геолокації та підписку на зміни координат.',
      'Зберігай останні 10 точок у Zustand/Context та в AsyncStorage.',
      'Рендери полілайн і відмічай, коли кур’єр відхилився від маршруту.',
    ],
  },
  {
    id: 'lab-haptics',
    title: 'Ритуал видачі',
    summary: 'Комбінація анімацій, жестів та haptic feedback для фінального підтвердження.',
    tags: ['expo-haptics', 'Gesture Handler', 'Lottie'],
    steps: [
      'Додай свайп для підтвердження отримання замовлення.',
      'Здійснюй легку вібрацію при кожному кроці чек-листа.',
      'Запиши лог у локальну історію та онови стрічку кур’єра.',
    ],
  },
  {
    id: 'lab-sync',
    title: 'Офлайн синхронізація',
    summary: 'Навчи застосунок збирати дії офлайн і відправляти їх після відновлення мережі.',
    tags: ['expo-network', 'SQLite', 'Background fetch'],
    steps: [
      'Кешуй операції видачі в локальній БД.',
      'Моніторь мережу та запускай синхронізацію, коли connection === online.',
      'Показуй прогрес синку прямо на екрані маршрутів.',
    ],
  },
];

const knowledgeTracks = [
  {
    id: 'track-eta',
    title: 'ETA engine',
    description: 'Розрахунок прогнозу прибуття з використанням середньої швидкості та затримок.',
    checklist: [
      'Симулюй API /eta та оновлюй його кожні 5 секунд.',
      'Додай fallback, коли координати недоступні (наприклад, ліфти/підвал).',
    ],
  },
  {
    id: 'track-safety',
    title: 'Безпека та логування',
    description: 'Пропрацьовуємо audit trail для кожного пакунку.',
    checklist: [
      'Створи middleware, який додає цифровий слід до кожної дії.',
      'Покажи на екрані клієнта хто і коли відкривав замовлення.',
    ],
  },
  {
    id: 'track-ux',
    title: 'Мікро-UI',
    description: 'Сервісні дрібниці: карусель фото, визначення кольору статусу, context menu.',
    checklist: [
      'Зроби міні-галерею пакунку з expo-image.',
      'Додай утримання для швидкого доступу до маршруту, дзвінка або чату.',
    ],
  },
];

export default function ExploreScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#fef3c7', dark: '#1f1b16' }}
      headerImage={<IconSymbol name="paperplane.fill" size={280} color="#f97316" style={styles.headerIcon} />}>
      <View style={styles.container}>
        <Text style={styles.kicker}>NextDrop Lab</Text>
        <Text style={styles.title}>Ще більше практики для нативних можливостей</Text>
        <Text style={styles.lead}>
          Ця вкладка — чек-лист ідей. Обирай сценарій, додавай власні дані та тестуй платні API не
          чекаючи справжнього бекенду.
        </Text>

        <View style={styles.focusGrid}>
          {focusAreas.map((focus) => (
            <View key={focus.id} style={[styles.focusCard, { backgroundColor: focus.bg }]}>
              <View style={styles.focusIconBubble}>
                <Ionicons name={focus.icon as keyof typeof Ionicons.glyphMap} size={20} color="#111827" />
              </View>
              <Text style={styles.focusTitle}>{focus.title}</Text>
              <Text style={styles.focusDesc}>{focus.desc}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Лабораторія маршрутів</Text>
          <Text style={styles.sectionLead}>Сценарії, які можна збирати шматочками прямо у цьому проєкті.</Text>
          {labs.map((lab) => (
            <View key={lab.id} style={styles.labCard}>
              <View style={styles.labHeader}>
                <Text style={styles.labTitle}>{lab.title}</Text>
                <View style={styles.tagGroup}>
                  {lab.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <Text style={styles.labSummary}>{lab.summary}</Text>
              <View style={styles.stepList}>
                {lab.steps.map((step, index) => (
                  <View key={step} style={styles.stepRow}>
                    <Ionicons name="checkmark-circle-outline" size={18} color="#2563eb" />
                    <Text style={styles.stepIndex}>{index + 1}.</Text>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Трек навчання</Text>
          <Text style={styles.sectionLead}>Відкривай блоки, працюй з чек-листами та дописуй власні.</Text>
          {knowledgeTracks.map((track) => (
            <View key={track.id} style={styles.collapsibleWrapper}>
              <Collapsible title={track.title}>
                <Text style={styles.trackDescription}>{track.description}</Text>
                {track.checklist.map((item) => (
                  <View key={item} style={styles.checkItem}>
                    <Ionicons name="ellipse" size={8} color="#9ca3af" />
                    <Text style={styles.checkText}>{item}</Text>
                  </View>
                ))}
              </Collapsible>
            </View>
          ))}
        </View>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerIcon: {
    position: 'absolute',
    bottom: -40,
    right: -10,
  },
  container: {
    padding: 20,
    gap: 24,
  },
  kicker: {
    color: '#fb923c',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
  },
  lead: {
    color: '#475569',
    fontSize: 15,
    lineHeight: 20,
  },
  focusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  focusCard: {
    flexBasis: '48%',
    borderRadius: 20,
    padding: 16,
    gap: 8,
  },
  focusIconBubble: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  focusDesc: {
    color: '#475569',
    fontSize: 13,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  sectionLead: {
    color: '#475569',
  },
  labCard: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 18,
    gap: 10,
    marginTop: 8,
    shadowColor: '#0f172a',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  labHeader: {
    gap: 6,
  },
  labTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  tagGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: '#e0e7ff',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#312e81',
  },
  labSummary: {
    color: '#475569',
  },
  stepList: {
    gap: 6,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  stepIndex: {
    fontWeight: '600',
    color: '#475569',
  },
  stepText: {
    flex: 1,
    color: '#1f2937',
  },
  collapsibleWrapper: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
  },
  trackDescription: {
    color: '#475569',
    marginBottom: 8,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  checkText: {
    color: '#111827',
    flex: 1,
  },
});
