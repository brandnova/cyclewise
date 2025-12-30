import React, { useState, useEffect } from 'react';
import {
  Image,
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Calendar } from 'lucide-react-native';

import LockScreen from './components/LockScreen';
import WelcomePage from './components/WelcomePage';
import SetupPage from './components/SetupPage';
import OverviewPage from './components/OverviewPage';
import CalendarPage from './components/CalendarPage';
import DailyLogPage from './components/DailyLogPage';
import SettingsPage from './components/SettingsPage';
import LogsHistoryPage from './components/LogsHistoryPage';
import * as storage from './utils/storage';
import AppIcon from './assets/icon.png';

export default function App() {
  const [isLocked, setIsLocked] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [settings, setSettings] = useState(null);
  const [logs, setLogs] = useState({});
  const [pin, setPin] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await storage.getAllData();
    
    if (data.pin) {
      setPin(data.pin);
      setIsLocked(true);
    }
    if (data.settings) {
      setSettings(data.settings);
    }
    if (data.logs) {
      setLogs(data.logs);
    }
  };

  const handleUnlock = () => {
    setIsLocked(false);
  };

  const handleSaveSettings = async (newSettings) => {
    setSettings(newSettings);
    await storage.saveSettings(newSettings);
    setCurrentPage(2);
  };

  const handleSaveLog = async (date, logData) => {
    const newLogs = { ...logs, [date]: logData };
    setLogs(newLogs);
    await storage.saveLog(date, logData);
  };

  const handleSetPin = async (newPin) => {
    setPin(newPin);
    await storage.setPin(newPin);
  };

  const handleClearAll = async () => {
    await storage.clearAllData();
    setSettings(null);
    setLogs({});
    setPin(null);
    setCurrentPage(0);
  };

  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, 5));
  };

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  if (isLocked) {
    return <LockScreen storedPin={pin} onUnlock={handleUnlock} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="transparent"
        translucent={true}
      />
      
      {/* Header with Navigation */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Image source={AppIcon} style={styles.appIcon} />
          <Text style={styles.headerTitle}>CycleWise</Text>
        </View>
        <Text style={styles.headerSubtitle}>Your private cycle companion</Text>
        
        {/* Quick Navigation - Only show after setup */}
        {settings && (
          <View style={styles.quickNav}>
            <TouchableOpacity 
              style={[styles.navButton, currentPage === 2 && styles.navButtonActive]}
              onPress={() => goToPage(2)}
            >
              <Text style={[styles.navButtonText, currentPage === 2 && styles.navButtonTextActive]}>
                Overview
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton, currentPage === 3 && styles.navButtonActive]}
              onPress={() => goToPage(3)}
            >
              <Text style={[styles.navButtonText, currentPage === 3 && styles.navButtonTextActive]}>
                Calendar
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton, currentPage === 4 && styles.navButtonActive]}
              onPress={() => goToPage(4)}
            >
              <Text style={[styles.navButtonText, currentPage === 4 && styles.navButtonTextActive]}>
                Log
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton, currentPage === 6 && styles.navButtonActive]}
              onPress={() => goToPage(6)}
            >
              <Text style={[styles.navButtonText, currentPage === 6 && styles.navButtonTextActive]}>
                History
              </Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton, currentPage === 5 && styles.navButtonActive]}
              onPress={() => goToPage(5)}
            >
              <Text style={[styles.navButtonText, currentPage === 5 && styles.navButtonTextActive]}>
                Settings
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Pages */}
      <ScrollView style={styles.content}>
        {currentPage === 0 && <WelcomePage onNext={nextPage} />}
        {currentPage === 1 && (
          <SetupPage
            onSave={handleSaveSettings}
            onBack={prevPage}
            initialSettings={settings}
          />
        )}
        {currentPage === 2 && (
          <OverviewPage
            settings={settings}
            onNext={nextPage}
            onBack={prevPage}
          />
        )}
        {currentPage === 3 && (
          <CalendarPage
            settings={settings}
            logs={logs}
            onNext={nextPage}
            onBack={prevPage}
          />
        )}
        {currentPage === 4 && (
          <DailyLogPage
            onSave={handleSaveLog}
            logs={logs}
            onNext={nextPage}
            onBack={prevPage}
          />
        )}
        {currentPage === 5 && (
          <SettingsPage
            onSetPin={handleSetPin}
            onClearAll={handleClearAll}
            onBack={prevPage}
            onEditSetup={() => goToPage(1)}
            hasPin={!!pin}
          />
        )}
        {currentPage === 6 && (
          <LogsHistoryPage
            logs={logs}
            onBack={prevPage}
          />
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Offline • No login • Your data stays on your device
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF2F8',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  appIcon: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#DB2777',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
    textAlign: 'center',
  },
  quickNav: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    justifyContent: 'center',
  },
  navButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
  },
  navButtonActive: {
    backgroundColor: '#DB2777',
  },
  navButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6B7280',
  },
  navButtonTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  footer: {
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  footerText: {
    fontSize: 11,
    color: '#9CA3AF',
  },
});