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
        <View style={styles.header}>
            <Text style={styles.title}>History</Text>
            <Text style={styles.subtitle}>
            {sortedLogs.length} entries
            </Text>
        </View>

        {sortedLogs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Calendar color="#D1D5DB" size={48} />
            <Text style={styles.emptyTitle}>No logs yet</Text>
          </View>
        ) : (
          <View style={styles.logsContainer}>
            {sortedLogs.map((log) => (
              <View key={log.date} style={styles.compactCard}>
                <View style={styles.dateColumn}>
                    <Text style={styles.dayText}>{new Date(log.date).getDate()}</Text>
                    <Text style={styles.monthText}>{new Date(log.date).toLocaleDateString('en-US', { month: 'short' })}</Text>
                </View>
                
                <View style={styles.dividerVertical} />

                <View style={styles.contentColumn}>
                    <View style={styles.row}>
                        <Text style={styles.relativeDate}>{getRelativeDate(log.date)}</Text>
                        {log.mood && <Text style={styles.moodBadge}>{log.mood}</Text>}
                    </View>
                    
                    {log.symptoms && (
                        <Text style={styles.symptomsText} numberOfLines={1}>
                            {log.symptoms}
                        </Text>
                    )}
                    
                    {log.note && (
                        <Text style={styles.noteText} numberOfLines={1}>
                            {log.note}
                        </Text>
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
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  logsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  compactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dateColumn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
  },
  dayText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  monthText: {
    fontSize: 11,
    color: '#6B7280',
    textTransform: 'uppercase',
  },
  dividerVertical: {
    width: 1,
    height: '80%',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 12,
  },
  contentColumn: {
    flex: 1,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  relativeDate: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  moodBadge: {
    fontSize: 12,
    color: '#DB2777',
    backgroundColor: '#FDF2F8',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  symptomsText: {
    fontSize: 14,
    color: '#4B5563',
  },
  noteText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 12,
    marginTop: 8,
  },
  backText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
});