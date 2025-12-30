import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { ArrowLeft, ArrowRight, Calendar, Droplet, Heart, Info } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function OverviewPage({ settings, onNext, onBack }) {
  const [cycleInfo, setCycleInfo] = useState(null);

  useEffect(() => {
    if (settings) {
      calculateCycle();
    }
  }, [settings]);

  const calculateCycle = () => {
    const startDate = new Date(settings.start);
    const cycleLength = settings.cycle;
    const periodLength = settings.period;

    const nextPeriod = new Date(startDate);
    nextPeriod.setDate(startDate.getDate() + cycleLength);

    const ovulation = new Date(nextPeriod);
    ovulation.setDate(nextPeriod.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(ovulation.getDate() - 5);

    const safeStart = new Date(startDate);
    safeStart.setDate(startDate.getDate() + periodLength);

    const safeEnd = new Date(fertileStart);
    safeEnd.setDate(fertileStart.getDate() - 1);

    setCycleInfo({
      nextPeriod: nextPeriod.toDateString(),
      ovulation: ovulation.toDateString(),
      safeWindow: `${safeStart.toDateString()} → ${safeEnd.toDateString()}`,
    });
  };

  if (!cycleInfo) return null;

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Your cycle overview</Text>
        <Text style={styles.subtitle}>Based on your cycle information</Text>

        <View style={styles.card}>
          <View style={styles.infoRow}>
            <View style={styles.iconCircle}>
              <Calendar color="#DB2777" size={20} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Next period</Text>
              <Text style={styles.infoValue}>{cycleInfo.nextPeriod}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.iconCircle}>
              <Droplet color="#7C3AED" size={20} />
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Ovulation day</Text>
              <Text style={styles.infoValue}>{cycleInfo.ovulation}</Text>
            </View>
          </View>
        </View>

        <View style={styles.safeCard}>
          <View style={styles.safeHeader}>
            <Heart color="#059669" size={24} />
            <Text style={styles.safeTitle}>Lower chance of pregnancy</Text>
          </View>
          <Text style={styles.safeWindow}>{cycleInfo.safeWindow}</Text>
          <View style={styles.disclaimerBox}>
            <Info color="#6B7280" size={16} />
            <Text style={styles.disclaimer}>
              Estimates only. Pregnancy can still occur.
            </Text>
          </View>
        </View>

        <View style={styles.insight}>
          <Text style={styles.insightText}>
            💡 <Text style={styles.insightBold}>Insight:</Text> Cycles can change due to stress, health, or lifestyle factors.
          </Text>
        </View>

        <View style={styles.navigation}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <ArrowLeft color="#6B7280" size={20} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.nextButton} onPress={onNext} activeOpacity={0.8}>
            <Text style={styles.nextButtonText}>View Calendar</Text>
            <ArrowRight color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    minHeight: height - 200,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FDF2F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: 16,
  },
  safeCard: {
    backgroundColor: '#ECFDF5',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  safeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  safeTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#059669',
  },
  safeWindow: {
    fontSize: 15,
    color: '#065F46',
    marginBottom: 12,
    fontWeight: '500',
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 8,
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    flex: 1,
  },
  insight: {
    backgroundColor: '#F3E8FF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E9D5FF',
  },
  insightText: {
    fontSize: 14,
    color: '#6B21A8',
    lineHeight: 20,
  },
  insightBold: {
    fontWeight: '700',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
  },
  backText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },
  nextButton: {
    flexDirection: 'row',
    backgroundColor: '#DB2777',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});