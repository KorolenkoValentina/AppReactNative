import { Ionicons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const storageShelves = [
  {
    id: 'shelf-a',
    label: 'Полиця А',
    items: [
      { name: 'Еспресо бленд', qty: 16, status: 'ok' },
      { name: 'Фільтр бленд', qty: 8, status: 'low' },
    ],
  },
  {
    id: 'shelf-b',
    label: 'Полиця B',
    items: [
      { name: 'Крафт-пакети', qty: 44, status: 'ok' },
      { name: 'Термо-бокси', qty: 5, status: 'critical' },
    ],
  },
];

const checkins = [
  {
    id: 'chk-1',
    title: 'Скан тікета від постачальника',
    detail: 'Зчитати QR і створити нову вхідну поставку у локальному state.',
    icon: 'scan-outline',
  },
  {
    id: 'chk-2',
    title: 'Контроль температури',
    detail: 'Змоделювати підключення сенсора і показати діапазон на графіку.',
    icon: 'thermometer-outline',
  },
  {
    id: 'chk-3',
    title: 'Фото стану складу',
    detail: 'Зробити прев\'ю з expo-image та дозволити залишати нотатку.',
    icon: 'camera-outline',
  },
];

const automationIdeas = [
  'Напиши функцію автопереобліку, що синхронізується при стабільному Wi-Fi.',
  'Зроби push-нагадування у разі status === critical.',
  'Додай режим сортування та пошуку, щоб тренувати роботу з FlatList.',
];

export default function WarehouseScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerCard}>
          <Text style={styles.kicker}>NextDrop Depot</Text>
          <Text style={styles.title}>Симулятор складу</Text>
          <Text style={styles.subtitle}>
            Відпрацьовуй прийом і зберігання відправлень: від швидких сканів до розумної
            автоматизації.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Полички та статуси</Text>
          {storageShelves.map((shelf) => (
            <View key={shelf.id} style={styles.shelfCard}>
              <View style={styles.shelfHeader}>
                <Text style={styles.shelfLabel}>{shelf.label}</Text>
                <Ionicons name="cube-outline" size={18} color="#475569" />
              </View>
              {shelf.items.map((item) => (
                <View key={item.name} style={styles.itemRow}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <View style={styles.itemRight}>
                    <Text style={styles.itemQty}>{item.qty} шт.</Text>
                    <View
                      style={[
                        styles.statusPill,
                        item.status === 'ok' && styles.statusOk,
                        item.status === 'low' && styles.statusLow,
                        item.status === 'critical' && styles.statusCritical,
                      ]}
                    >
                      <Text style={styles.statusText}>{item.status}</Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Чек-ін сценарії</Text>
          {checkins.map((check) => (
            <View key={check.id} style={styles.checkCard}>
              <View style={styles.checkIcon}>
                <Ionicons name={check.icon as keyof typeof Ionicons.glyphMap} size={20} color="#0f172a" />
              </View>
              <View style={styles.checkContent}>
                <Text style={styles.checkTitle}>{check.title}</Text>
                <Text style={styles.checkDetail}>{check.detail}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ідеї автоматизації</Text>
          {automationIdeas.map((idea) => (
            <View key={idea} style={styles.ideaRow}>
              <Ionicons name="sparkles-outline" size={16} color="#a855f7" />
              <Text style={styles.ideaText}>{idea}</Text>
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
    backgroundColor: '#f8fafc',
  },
  container: {
    padding: 20,
    gap: 24,
  },
  headerCard: {
    backgroundColor: '#0f172a',
    borderRadius: 24,
    padding: 24,
    gap: 10,
  },
  kicker: {
    color: '#bae6fd',
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    color: '#cbd5f5',
    fontSize: 15,
    lineHeight: 20,
  },
  section: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  shelfCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  shelfHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shelfLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    color: '#1e293b',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemQty: {
    color: '#0f172a',
    fontWeight: '600',
  },
  statusPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  statusText: {
    color: '#0f172a',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 11,
  },
  statusOk: {
    backgroundColor: '#bbf7d0',
  },
  statusLow: {
    backgroundColor: '#fde68a',
  },
  statusCritical: {
    backgroundColor: '#fecdd3',
  },
  checkCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 16,
    gap: 12,
    alignItems: 'center',
  },
  checkIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#e0f2fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkContent: {
    flex: 1,
    gap: 4,
  },
  checkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  checkDetail: {
    color: '#475569',
    fontSize: 13,
  },
  ideaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
  },
  ideaText: {
    color: '#372f47',
    flex: 1,
  },
});
