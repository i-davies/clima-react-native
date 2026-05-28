import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Clima } from '../../App';

interface PremiumWeatherCardProps {
  clima: Clima;
}

export default function PremiumWeatherCard({ clima }: PremiumWeatherCardProps) {
  if (!clima) return null;

  // Mapear condição do clima para o ícone correspondente do Feather Icons
  const getIconName = (condicao: string): "sun" | "cloud-rain" | "cloud" | "cloud-lightning" => {
    const cond = condicao ? condicao.toLowerCase().trim() : "";
    if (cond.includes('ensolarado') || cond.includes('limpo') || cond.includes('sol')) {
      return 'sun';
    }
    if (cond.includes('chuva') || cond.includes('garoa') || cond.includes('tempestade') || cond.includes('precipitacao')) {
      return 'cloud-rain';
    }
    if (cond.includes('nublado') || cond.includes('coberto') || cond.includes('parcialmente')) {
      return 'cloud';
    }
    return 'cloud-lightning'; // Fallback padrão
  };

  // Cor do ícone de acordo com a condição climática
  const getIconColor = (condicao: string): string => {
    const cond = condicao ? condicao.toLowerCase().trim() : "";
    if (cond.includes('ensolarado') || cond.includes('limpo') || cond.includes('sol')) {
      return '#f59e0b'; // Dourado quente
    }
    if (cond.includes('chuva') || cond.includes('garoa')) {
      return '#3b82f6'; // Azul chuva
    }
    return '#64748b'; // Cinza nuvens
  };

  return (
    <View style={styles.card}>
      {/* Cidade e Horário de Atualização */}
      <Text style={styles.cityName}>{clima.cidade}</Text>
      <Text style={styles.timestamp}>Sincronizado às {clima.dataAtualizacao}</Text>

      {/* Bloco de Temperatura Principal */}
      <View style={styles.mainInfo}>
        <Feather name={getIconName(clima.condicao)} size={68} color={getIconColor(clima.condicao)} />
        <View style={styles.tempContainer}>
          <Text style={styles.tempText}>{clima.temperatura}</Text>
          <Text style={styles.tempUnit}>°C</Text>
        </View>
      </View>

      {/* Condição por Extenso */}
      <Text style={styles.conditionText}>{clima.condicao}</Text>

      {/* Linha Divisória */}
      <View style={styles.divider} />

      {/* Grade de Detalhes Secundários */}
      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Feather name="droplet" size={20} color="#06b6d4" />
          <View>
            <Text style={styles.detailLabel}>Umidade</Text>
            <Text style={styles.detailValue}>{clima.umidade}%</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <Feather name="wind" size={20} color="#10b981" />
          <View>
            <Text style={styles.detailLabel}>Vento</Text>
            <Text style={styles.detailValue}>{clima.vento} km/h</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    alignItems: 'center',
    marginVertical: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  cityName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#94a3b8',
    marginBottom: 20,
  },
  mainInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 8,
  },
  tempContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  tempText: {
    fontSize: 64,
    fontWeight: '800',
    color: '#0f172a',
    lineHeight: 70,
  },
  tempUnit: {
    fontSize: 24,
    fontWeight: '600',
    color: '#0f172a',
    marginTop: 8,
  },
  conditionText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'capitalize',
    marginBottom: 24,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#f1f5f9',
    marginBottom: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailLabel: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
  },
});
