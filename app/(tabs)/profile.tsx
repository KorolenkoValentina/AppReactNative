import { Ionicons } from '@expo/vector-icons';
import { FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const streaks = [
  { id: 'streak-1', label: 'Дні поспіль у сервісі', value: 12 },
  { id: 'streak-2', label: 'Бездоганних доставок', value: 48 },
  { id: 'streak-3', label: 'Фідбеків 5★', value: 31 },
];

const achievements = [
  {
    id: 'ach-1',
    title: 'Courier Sensei',
    note: '3 складні маршрути поспіль без затримок. Додай перевірку в коді і збирай бейдж.',
    color: '#fbbf24',
  },
  {
    id: 'ach-2',
    title: 'Нічний пік',
    note: 'Симуляція нічної зміни з push-алертами. Придумай три стани для відпочинку.',
    color: '#60a5fa',
  },
  {
    id: 'ach-3',
    title: 'Zero Waste',
    note: 'Відмічай пакунки, які повернулися, і запускай автоматичну рециркуляцію.',
    color: '#34d399',
  },
];

const learningFeed = [
  {
    id: 'feed-1',
    time: '10:12',
    text: 'Пройшов тренування “Live-route трекер”. Додай тепер real-time кольори статусів.',
  },
  {
    id: 'feed-2',
    time: '09:05',
    text: 'Перевірив 4 складські чек-листи. Варто впровадити вибір партії через QR.',
  },
  {
    id: 'feed-3',
    time: 'Вчора',
    text: 'Оновлено персональний ETA-алгоритм. Порівняй з версією з Explore.',
  },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Ionicons name="person-outline" size={32} color="#fff" />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>NextDrop Pilot</Text>
            <Text style={styles.heroSubtitle}>Трекни прогрес і заплануй наступні апдейти.</Text>
          </View>
        </View>

        <FlatList
          data={streaks}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.streakRow}
          renderItem={({ item }) => (
            <View style={styles.streakCard}>
              <Text style={styles.streakValue}>{item.value}</Text>
              <Text style={styles.streakLabel}>{item.label}</Text>
            </View>
          )}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Досягнення</Text>
          {achievements.map((ach) => (
            <View key={ach.id} style={[styles.achievementCard, { borderColor: ach.color }]}>
              <View style={[styles.achievementBadge, { backgroundColor: ach.color }]}>
                <Ionicons name="trophy-outline" size={20} color="#0f172a" />
              </View>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>{ach.title}</Text>
                <Text style={styles.achievementNote}>{ach.note}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Стрічка навчання</Text>
          {learningFeed.map((entry) => (
            <View key={entry.id} style={styles.feedRow}>
              <View style={styles.feedIcon}>
                <Ionicons name="book-outline" size={18} color="#2563eb" />
              </View>
              <View style={styles.feedBody}>
                <Text style={styles.feedTime}>{entry.time}</Text>
                <Text style={styles.feedText}>{entry.text}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f4f6fb',
  },
  container: {
    padding: 20,
    gap: 24,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#1f2937',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  heroSubtitle: {
    color: '#cbd5f5',
  },
  streakRow: {
    gap: 12,
  },
  streakCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 18,
    width: 180,
    gap: 6,
  },
  streakValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
  },
  streakLabel: {
    color: '#475569',
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  achievementCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 2,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  achievementBadge: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementContent: {
    flex: 1,
    gap: 4,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  achievementNote: {
    color: '#475569',
  },
  feedRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
  },
  feedIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#dbeafe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedBody: {
    flex: 1,
    gap: 4,
  },
  feedTime: {
    fontSize: 12,
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  feedText: {
    color: '#0f172a',
  },
});
