import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { fetchMetalQuote } from '../services/api';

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

export default function MetalCard({
  metalKey,
  metalName,
  onPress,
  refreshToken,
}) {
  const [metalData, setMetalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const MIN_LOADING_MS = 1200;
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const loadMetal = useCallback(async () => {
    const startedAt = Date.now();

    try {
      setLoading(true);
      setError('');
      const data = await fetchMetalQuote(metalKey);
      setMetalData(data);
    } catch (loadError) {
      setError(loadError?.message || 'Failed to fetch data');
    } finally {
      const elapsed = Date.now() - startedAt;
      await sleep(Math.max(0, MIN_LOADING_MS - elapsed));
      setLoading(false);
    }
  }, [metalKey]);

  useEffect(() => {
    loadMetal();
  }, [loadMetal, refreshToken]);

  if (loading) {
    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{metalName}</Text>
          <View style={styles.loadingBadge}>
            <ActivityIndicator size="small" color="#fbbf24" />
            <Text style={styles.loadingText}>Loading</Text>
          </View>
        </View>
        <Text style={styles.loadingMessage}>Fetching latest market quote...</Text>
      </View>
    );
  }

  if (error || !metalData) {
    return (
      <View style={styles.card}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{metalName}</Text>
          <View style={styles.errorBadge}>
            <Text style={styles.errorBadgeText}>Error</Text>
          </View>
        </View>
        <Text style={styles.errorText}>Something went wrong. Please try again.</Text>
        <Pressable style={styles.retryButton} onPress={loadMetal}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  const trendDirection = getTrendDirection(metalData);
  const trendUi = TREND_UI[trendDirection] ?? TREND_UI.flat;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(metalData)}
    >
      <View style={styles.topRow}>
        <Text style={styles.name}>{metalData.name}</Text>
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
            {trendUi.icon} {formatPercent(metalData.changePercent)}
          </Text>
        </View>
      </View>

      <Text style={styles.priceLabel}>Current Price</Text>
      <Text style={styles.price}>{formatPrice(metalData.currentPrice)}</Text>
      <Text style={styles.unit}>per {metalData.unit}</Text>

      <View style={styles.footerRow}>
        <Text style={styles.updated}>Updated {formatTime(metalData.fetchedAt)}</Text>
        <Text style={[styles.changeValue, { color: trendUi.color }]}>
          {trendUi.icon} {formatSignedPrice(metalData.priceChange)}
        </Text>
      </View>

      <Text style={styles.comparisonNote}>vs previous close</Text>
      <Text style={styles.tapHint}>Tap to open detailed analytics</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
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
  cardPressed: {
    opacity: 0.93,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#e2e8f0',
  },
  loadingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#0f172a',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  loadingText: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: '600',
    color: '#fbbf24',
  },
  loadingMessage: {
    color: '#94a3b8',
    fontSize: 13,
  },
  trendBadge: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  trendBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  priceLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: '#94a3b8',
  },
  price: {
    fontSize: 34,
    fontWeight: '800',
    color: '#f8fafc',
    marginTop: 4,
  },
  unit: {
    marginTop: 2,
    fontSize: 13,
    color: '#94a3b8',
  },
  footerRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  updated: {
    fontSize: 12,
    color: '#64748b',
  },
  changeValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  comparisonNote: {
    marginTop: 3,
    fontSize: 11,
    color: '#64748b',
    textAlign: 'right',
  },
  tapHint: {
    marginTop: 12,
    fontSize: 12,
    color: '#cbd5e1',
  },
  errorBadge: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.35)',
    backgroundColor: 'rgba(239, 68, 68, 0.14)',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  errorBadgeText: {
    color: '#f87171',
    fontSize: 12,
    fontWeight: '700',
  },
  errorText: {
    fontSize: 14,
    color: '#fca5a5',
    marginBottom: 12,
  },
  retryButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#fbbf24',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  retryButtonText: {
    color: '#111827',
    fontWeight: '700',
  },
});