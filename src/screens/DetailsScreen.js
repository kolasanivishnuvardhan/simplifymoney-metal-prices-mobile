import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

const formatPrice = (value) => `₹${Number(value).toFixed(2)}`;

const formatSignedPrice = (value) => {
  const absoluteValue = Math.abs(Number(value));

  if (value > 0) {
    return `+₹${absoluteValue.toFixed(2)}`;
  }

  if (value < 0) {
    return `-₹${absoluteValue.toFixed(2)}`;
  }

  return `₹${absoluteValue.toFixed(2)}`;
};

const formatPercent = (value) => {
  const numericValue = Number(value);

  if (numericValue > 0) {
    return `+${numericValue.toFixed(2)}%`;
  }

  return `${numericValue.toFixed(2)}%`;
};

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const formatTime = (isoString) =>
  new Date(isoString).toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
  });

const TREND_UI = {
  up: {
    icon: '▲',
    color: '#4ade80',
    backgroundColor: 'rgba(34, 197, 94, 0.14)',
    borderColor: 'rgba(34, 197, 94, 0.35)',
  },
  down: {
    icon: '▼',
    color: '#f87171',
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    borderColor: 'rgba(239, 68, 68, 0.35)',
  },
  flat: {
    icon: '•',
    color: '#cbd5e1',
    backgroundColor: 'rgba(148, 163, 184, 0.14)',
    borderColor: 'rgba(148, 163, 184, 0.35)',
  },
};

const getTrendDirection = (metalData) => {
  if (metalData?.trend) {
    return metalData.trend;
  }

  if (metalData?.priceChange > 0) {
    return 'up';
  }

  if (metalData?.priceChange < 0) {
    return 'down';
  }

  return 'flat';
};

function DetailRow({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

export default function DetailsScreen({ route }) {
  const metalData = route.params?.metalData;

  if (!metalData) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.errorText}>Metal details are not available.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const trendDirection = getTrendDirection(metalData);
  const trendUi = TREND_UI[trendDirection] ?? TREND_UI.flat;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageLabel}>Asset Analytics</Text>
        <Text style={styles.title}>{metalData.name}</Text>

        <View style={styles.priceCard}>
          <Text style={styles.priceLabel}>Current Price</Text>
          <Text style={styles.currentPrice}>{formatPrice(metalData.currentPrice)}</Text>
          <Text style={styles.currentUnit}>per {metalData.unit}</Text>

          <View
            style={[
              styles.trendBadge,
              {
                backgroundColor: trendUi.backgroundColor,
                borderColor: trendUi.borderColor,
              },
            ]}
          >
            <Text style={[styles.trendBadgeText, { color: trendUi.color }]}> 
              {trendUi.icon} {formatSignedPrice(metalData.priceChange)} ({formatPercent(metalData.changePercent)})
            </Text>
          </View>

          <Text style={styles.referenceText}>Compared with previous close</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Previous Session</Text>
          <DetailRow
            label="Current Price"
            value={`${formatPrice(metalData.currentPrice)} / ${metalData.unit}`}
          />
          <DetailRow
            label="Previous Open Price"
            value={formatPrice(metalData.previousOpen)}
          />
          <DetailRow
            label="Previous Close Price"
            value={formatPrice(metalData.previousClose)}
          />
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Timestamp</Text>
          <DetailRow label="Current Date" value={formatDate(metalData.fetchedAt)} />
          <DetailRow label="Current Time" value={formatTime(metalData.fetchedAt)} />
        </View>

        <Text style={styles.footerNote}>
          Prices are mock live quotes for assignment demonstration.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#060b15',
  },
  container: {
    paddingBottom: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  pageLabel: {
    color: '#fbbf24',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 14,
  },
  priceCard: {
    backgroundColor: '#101828',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    padding: 16,
    marginBottom: 14,
    shadowColor: '#020617',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.32,
    shadowRadius: 14,
    elevation: 7,
  },
  priceLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: '#94a3b8',
  },
  currentPrice: {
    fontSize: 38,
    fontWeight: '800',
    color: '#f8fafc',
    marginTop: 2,
  },
  currentUnit: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 2,
  },
  trendBadge: {
    alignSelf: 'flex-start',
    marginTop: 14,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  trendBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  referenceText: {
    marginTop: 8,
    color: '#64748b',
    fontSize: 12,
  },
  sectionCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1f2937',
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#e2e8f0',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1e293b',
  },
  label: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
  },
  footerNote: {
    color: '#64748b',
    fontSize: 12,
    marginTop: 2,
    textAlign: 'center',
  },
  errorText: {
    color: '#fca5a5',
    fontSize: 15,
  },
});