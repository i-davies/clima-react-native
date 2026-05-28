import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface OfflineAlertProps {
  isOffline: boolean;
}

export default function OfflineAlert({ isOffline }: OfflineAlertProps) {
  if (!isOffline) {
    return (
      <View style={[styles.banner, styles.online]}>
        <Feather name="cloud" size={16} color="#10b981" />
        <Text style={styles.textOnline}>Conectado à Nuvem (API Ativa)</Text>
      </View>
    );
  }

  return (
    <View style={[styles.banner, styles.offline]}>
      <Feather name="database" size={16} color="#ef4444" />
      <Text style={styles.textOffline}>Modo Offline (Dados Locais via AsyncStorage)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginVertical: 10,
    gap: 8,
    borderWidth: 1,
    width: '100%',
  },
  online: {
    backgroundColor: '#ecfdf5',
    borderColor: '#a7f3d0',
  },
  offline: {
    backgroundColor: '#fef2f2',
    borderColor: '#fca5a5',
  },
  textOnline: {
    color: '#065f46',
    fontWeight: '600',
    fontSize: 13,
  },
  textOffline: {
    color: '#991b1b',
    fontWeight: '600',
    fontSize: 13,
  },
});
