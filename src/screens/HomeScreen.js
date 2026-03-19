import { useState } from 'react';
import { FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import MetalCard from '../components/MetalCard';
import { METAL_LIST } from '../services/api';

export default function HomeScreen({ navigation }) {
  const [refreshTick, setRefreshTick] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSelectMetal = (metalData) => {
    navigation.navigate('Details', { metalData });
  };

  const handleRefreshAll = () => {
    setIsRefreshing(true);
    setRefreshTick((currentValue) => currentValue + 1);

    setTimeout(() => {
      setIsRefreshing(false);
    }, 1400);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={METAL_LIST}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <MetalCard
            metalKey={item.key}
            metalName={item.name}
            onPress={handleSelectMetal}
            refreshToken={refreshTick}
          />
        )}
        ListHeaderComponent={
          <View style={styles.headerSection}>
            <Text style={styles.pageLabel}>Precious Metals</Text>
            <Text style={styles.heading}>Market Dashboard</Text>
            <Text style={styles.subHeading}>
              Track live rates and tap any card for deeper analytics.
            </Text>

            <View style={styles.overviewCard}>
              <View style={styles.overviewTopRow}>
                <Text style={styles.overviewTitle}>Tracked Assets</Text>
                <Text style={styles.overviewCount}>{METAL_LIST.length}</Text>
              </View>
              <Text style={styles.overviewHint}>
                Every metal card fetches data independently.
              </Text>
            </View>

            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Live Quotes</Text>
              <Pressable
                style={({ pressed }) => [
                  styles.refreshButton,
                  isRefreshing && styles.refreshButtonDisabled,
                  pressed && styles.refreshButtonPressed,
                ]}
                onPress={handleRefreshAll}
                disabled={isRefreshing}
              >
                <Text style={styles.refreshButtonText}>
                  {isRefreshing ? 'Refreshing...' : 'Refresh'}
                </Text>
              </Pressable>
            </View>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#060b15',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 22,
  },
  headerSection: {
    marginBottom: 10,
  },
  pageLabel: {
    fontSize: 12,
    color: '#fbbf24',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 6,
  },
  subHeading: {
    fontSize: 14,
    color: '#94a3b8',
    marginBottom: 16,
  },
  overviewCard: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1f2937',
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
    shadowColor: '#020617',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 5,
  },
  overviewTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  overviewTitle: {
    color: '#e2e8f0',
    fontSize: 14,
    fontWeight: '600',
  },
  overviewCount: {
    color: '#fbbf24',
    fontSize: 24,
    fontWeight: '800',
  },
  overviewHint: {
    color: '#94a3b8',
    fontSize: 13,
  },
  sectionTitle: {
    color: '#cbd5e1',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionHeaderRow: {
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  refreshButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#fbbf24',
    backgroundColor: '#182134',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  refreshButtonPressed: {
    opacity: 0.92,
  },
  refreshButtonDisabled: {
    opacity: 0.7,
  },
  refreshButtonText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: '700',
  },
});