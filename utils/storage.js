import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage keys
const KEYS = {
  PIN: 'pin',
  SETTINGS: 'settings',
  LOGS: 'logs',
};

// PIN operations
export const getPin = async () => {
  try {
    return await AsyncStorage.getItem(KEYS.PIN);
  } catch (error) {
    console.error('Error getting PIN:', error);
    return null;
  }
};

export const setPin = async (pin) => {
  try {
    await AsyncStorage.setItem(KEYS.PIN, pin);
    return true;
  } catch (error) {
    console.error('Error setting PIN:', error);
    return false;
  }
};

// Settings operations
export const getSettings = async () => {
  try {
    const settings = await AsyncStorage.getItem(KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : null;
  } catch (error) {
    console.error('Error getting settings:', error);
    return null;
  }
};

export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

// Logs operations
export const getLogs = async () => {
  try {
    const logs = await AsyncStorage.getItem(KEYS.LOGS);
    return logs ? JSON.parse(logs) : {};
  } catch (error) {
    console.error('Error getting logs:', error);
    return {};
  }
};

export const saveLogs = async (logs) => {
  try {
    await AsyncStorage.setItem(KEYS.LOGS, JSON.stringify(logs));
    return true;
  } catch (error) {
    console.error('Error saving logs:', error);
    return false;
  }
};

export const saveLog = async (date, logData) => {
  try {
    const logs = await getLogs();
    logs[date] = logData;
    await saveLogs(logs);
    return true;
  } catch (error) {
    console.error('Error saving log:', error);
    return false;
  }
};

// Clear all data
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing data:', error);
    return false;
  }
};

// Get all data at once (for initial load)
export const getAllData = async () => {
  try {
    const [pin, settings, logs] = await Promise.all([
      getPin(),
      getSettings(),
      getLogs(),
    ]);
    return { pin, settings, logs };
  } catch (error) {
    console.error('Error getting all data:', error);
    return { pin: null, settings: null, logs: {} };
  }
};