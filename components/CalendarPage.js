import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Dimensions, 
  ScrollView,
  Modal 
} from 'react-native';
import { ArrowLeft, ArrowRight, X, Calendar as CalendarIcon } from 'lucide-react-native';

const { height, width } = Dimensions.get('window');

export default function CalendarPage({ settings, logs, onNext, onBack }) {
  const [calendarDays, setCalendarDays] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (settings) {
      generateCalendar();
    }
  }, [settings]);

  const generateCalendar = () => {
    // Parse the date correctly to avoid timezone issues
    const [year, month, day] = settings.start.split('-').map(Number);
    const startDate = new Date(year, month - 1, day); // month is 0-indexed
    
    const cycleLength = settings.cycle;
    const periodLength = settings.period;

    // Calculate cycle dates
    const nextPeriod = new Date(startDate);
    nextPeriod.setDate(startDate.getDate() + cycleLength);

    const ovulation = new Date(nextPeriod);
    ovulation.setDate(nextPeriod.getDate() - 14);

    const fertileStart = new Date(ovulation);
    fertileStart.setDate(ovulation.getDate() - 5);

    const fertileEnd = new Date(ovulation);

    // Get current month info
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push({ type: 'empty', key: `empty-${i}` });
    }

    // Days of the month
    for (let d = 1; d <= daysInMonth; d++) {
      const currentDate = new Date(currentYear, currentMonth, d);
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      
      let dayType = 'normal';
      
      // Helper function to compare dates (ignoring time)
      const isSameDay = (date1, date2) => {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
      };

      const isDateInRange = (date, start, end) => {
        const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const startOnly = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endOnly = new Date(end.getFullYear(), end.getMonth(), end.getDate());
        return dateOnly >= startOnly && dateOnly <= endOnly;
      };

      // Check if it's ovulation day
      if (isSameDay(currentDate, ovulation)) {
        dayType = 'ovulation';
      }
      // Check if it's in fertile window
      else if (isDateInRange(currentDate, fertileStart, fertileEnd)) {
        dayType = 'fertile';
      }
      // Check if it's period day
      else if (isDateInRange(currentDate, startDate, new Date(startDate.getTime() + (periodLength - 1) * 24 * 60 * 60 * 1000))) {
        dayType = 'period';
      }
      // Check if it's safe day (between period end and fertile window start)
      else if (currentDate > new Date(startDate.getTime() + periodLength * 24 * 60 * 60 * 1000) && 
               currentDate < fertileStart) {
        dayType = 'safe';
      }

      // Check if there's a log for this day
      const hasLog = logs && logs[dateStr];

      days.push({ 
        day: d, 
        type: dayType, 
        key: `day-${d}`,
        dateStr: dateStr,
        hasLog: hasLog,
        isToday: isSameDay(currentDate, now)
      });
    }

    setCalendarDays(days);
  };

  const getDayStyle = (type) => {
    switch (type) {
      case 'ovulation':
        return styles.ovulationDay;
      case 'fertile':
        return styles.fertileDay;
      case 'safe':
        return styles.safeDay;
      case 'period':
        return styles.periodDay;
      default:
        return styles.normalDay;
    }
  };

  const handleDayPress = (item) => {
    if (item.type !== 'empty') {
      setSelectedDate(item);
      setModalVisible(true);
    }
  };

  const getLogForDate = () => {
    if (selectedDate && logs && logs[selectedDate.dateStr]) {
      return logs[selectedDate.dateStr];
    }
    return null;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <Text style={styles.title}>Cycle calendar</Text>
        
        <View style={styles.legendContainer}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FECACA' }]} />
            <Text style={styles.legendText}>Period</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#D8B4FE' }]} />
            <Text style={styles.legendText}>Ovulation</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#86EFAC' }]} />
            <Text style={styles.legendText}>Fertile</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#BFDBFE' }]} />
            <Text style={styles.legendText}>Safe</Text>
          </View>
        </View>

        <View style={styles.calendarCard}>
          <View style={styles.calendar}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
              <View key={`header-${index}`} style={styles.dayHeader}>
                <Text style={styles.dayHeaderText}>{day}</Text>
              </View>
            ))}
            {calendarDays.map((item) =>
              item.type === 'empty' ? (
                <View key={item.key} style={styles.emptyDay} />
              ) : (
                <TouchableOpacity 
                  key={item.key} 
                  style={[
                    styles.day, 
                    getDayStyle(item.type),
                    item.isToday && styles.todayBorder
                  ]}
                  onPress={() => handleDayPress(item)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dayText,
                    item.isToday && styles.todayText
                  ]}>
                    {item.day}
                  </Text>
                  {item.hasLog && (
                    <View style={styles.logIndicator} />
                  )}
                </TouchableOpacity>
              )
            )}
          </View>
        </View>

        <Text style={styles.hint}>
          💡 Tap on any date to view or add daily logs
        </Text>

        <View style={styles.navigation}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <ArrowLeft color="#6B7280" size={20} />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.nextButton} onPress={onNext} activeOpacity={0.8}>
            <Text style={styles.nextButtonText}>Daily Log</Text>
            <ArrowRight color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Modal for Day Details */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <CalendarIcon color="#DB2777" size={24} />
              <Text style={styles.modalTitle}>
                {selectedDate && formatDate(selectedDate.dateStr)}
              </Text>
              <TouchableOpacity 
                onPress={() => setModalVisible(false)}
                style={styles.closeButton}
              >
                <X color="#6B7280" size={24} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              {getLogForDate() ? (
                <View style={styles.logContent}>
                  {getLogForDate().mood && (
                    <View style={styles.logSection}>
                      <Text style={styles.logLabel}>Mood</Text>
                      <Text style={styles.logValue}>{getLogForDate().mood}</Text>
                    </View>
                  )}
                  
                  {getLogForDate().symptoms && (
                    <View style={styles.logSection}>
                      <Text style={styles.logLabel}>Symptoms</Text>
                      <Text style={styles.logValue}>{getLogForDate().symptoms}</Text>
                    </View>
                  )}
                  
                  {getLogForDate().note && (
                    <View style={styles.logSection}>
                      <Text style={styles.logLabel}>Notes</Text>
                      <Text style={styles.logValue}>{getLogForDate().note}</Text>
                    </View>
                  )}
                </View>
              ) : (
                <View style={styles.noLogContainer}>
                  <Text style={styles.noLogText}>
                    No log entry for this day
                  </Text>
                  <Text style={styles.noLogHint}>
                    Go to Daily Log to add an entry
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity 
              style={styles.modalCloseButton}
              onPress={() => setModalVisible(false)}
              activeOpacity={0.8}
            >
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    marginBottom: 16,
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  dayHeader: {
    width: `${(100 - 3) / 7}%`,
    alignItems: 'center',
    paddingVertical: 12,
  },
  dayHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
  },
  day: {
    width: `${(100 - 3) / 7}%`,
    aspectRatio: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  emptyDay: {
    width: `${(100 - 3) / 7}%`,
    aspectRatio: 1,
  },
  dayText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  todayBorder: {
    borderWidth: 2,
    borderColor: '#1F2937',
  },
  todayText: {
    fontWeight: '700',
  },
  logIndicator: {
    position: 'absolute',
    bottom: 4,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DB2777',
  },
  normalDay: {
    backgroundColor: '#FFFFFF',
  },
  ovulationDay: {
    backgroundColor: '#D8B4FE',
    borderColor: '#C084FC',
  },
  fertileDay: {
    backgroundColor: '#86EFAC',
    borderColor: '#4ADE80',
  },
  safeDay: {
    backgroundColor: '#BFDBFE',
    borderColor: '#60A5FA',
  },
  periodDay: {
    backgroundColor: '#FECACA',
    borderColor: '#FCA5A5',
  },
  hint: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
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
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingBottom: 40,
    paddingHorizontal: 24,
    maxHeight: height * 0.7,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  closeButton: {
    padding: 4,
  },
  modalBody: {
    marginBottom: 20,
  },
  logContent: {
    gap: 16,
  },
  logSection: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
  },
  logLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 6,
  },
  logValue: {
    fontSize: 15,
    color: '#1F2937',
    lineHeight: 22,
  },
  noLogContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noLogText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  noLogHint: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  modalCloseButton: {
    backgroundColor: '#DB2777',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#DB2777',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalCloseButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});