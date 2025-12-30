import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { ArrowLeft, Calendar, Smile, FileText } from 'lucide-react-native';

const { height } = Dimensions.get('window');

export default function LogsHistoryPage({ logs, onBack }) {
  // Sort logs by date (newest first)
  const sortedLogs = Object.keys(logs || {})
    .sort((a, b) => new Date(b) - new Date(a))
    .map(dateStr => ({
      date: dateStr,
      ...logs[dateStr]
    }));

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getRelativeDate = (dateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const logDate = new Date(dateStr + 'T00:00:00');
    logDate.setHours(0, 0, 0, 0);
    
    const diffTime = today - logDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(dateStr);
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Log History</Text>
        <Text style={styles.subtitle}>
          {sortedLogs.length} {sortedLogs.length === 1 ? 'entry' : 'entries'} recorded
        </Text>

        {sortedLogs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Calendar color="#D1D5DB" size={64} />
            <Text style={styles.emptyTitle}>No logs yet</Text>
            <Text style={styles.emptyText}>
              Start tracking your daily mood and symptoms to see patterns over time
            </Text>
          </View>
        ) : (
          <View style={styles.logsContainer}>
            {sortedLogs.map((log, index) => (
              <View key={log.date} style={styles.logCard}>
                <View style={styles.logHeader}>
                  <View style={styles.dateContainer}>
                    <Calendar color="#DB2777" size={20} />
                    <View>
                      <Text style={styles.logDate}>{getRelativeDate(log.date)}</Text>
                      <Text style={styles.logDateFull}>{formatDate(log.date)}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.logBody}>
                  {log.mood && (
                    <View style={styles.logItem}>
                      <Smile color="#6B7280" size={18} />
                      <View style={styles.logItemContent}>
                        <Text style={styles.logItemLabel}>Mood</Text>
                        <Text style={styles.logItemValue}>{log.mood}</Text>
                      </View>
                    </View>
                  )}

                  {log.symptoms && (
                    <View style={styles.logItem}>
                      <FileText color="#6B7280" size={18} />
                      <View style={styles.logItemContent}>
                        <Text style={styles.logItemLabel}>Symptoms</Text>
                        <Text style={styles.logItemValue}>{log.symptoms}</Text>
                      </View>
                    </View>
                  )}

                  {log.note && (
                    <View style={styles.logItem}>
                      <FileText color="#6B7280" size={18} />
                      <View style={styles.logItemContent}>
                        <Text style={styles.logItemLabel}>Notes</Text>
                        <Text style={styles.logItemValue}>{log.note}</Text>
                      </View>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
          <ArrowLeft color="#6B7280" size={20} />
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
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
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6B7280',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    paddingHorizontal: 40,
    lineHeight: 20,
  },
  logsContainer: {
    gap: 16,
    marginBottom: 24,
  },
  logCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  logHeader: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logDate: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  logDateFull: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  logBody: {
    gap: 12,
  },
  logItem: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  logItemContent: {
    flex: 1,
  },
  logItemLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  logItemValue: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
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
});