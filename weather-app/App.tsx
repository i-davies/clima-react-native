import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Keyboard,
  Alert
} from 'react-native';

// CONFIGURAÇÃO DA API (Importa o IP centralizado)
import { API_URL } from './src/utils/api';

import { OfflineAlert, PremiumWeatherCard } from './src/components'

// TODO 1: Importar o AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

// Definição da Interface de Clima para o TypeScript
export interface Clima {
  cidade: string;
  temperatura: number;
  condicao: string;
  umidade: number;
  vento: number;
  dataAtualizacao: string;
}

// Timeout em milissegundos para a requisição à API
const API_TIMEOUT_MS: number = 1000;

export default function App() {
  // Campo de busca (já inicializado para facilitar a digitação)
  const [cidadeBusca, setCidadeBusca] = useState<string>('Registro');

  // TODO 2: Criar os hooks de estado tipados (clima, carregando, offline)
  const [clima, setClima] = useState<Clima | null>(null);
  const [carregando, setCarregando] = useState<boolean>(false);
  const [offline, setOffline] = useState<boolean>(false);


  // Gera a chave do cache baseada no nome da cidade (normalizado)
  const getCacheKey = (cidade: string): string => {
    return `@clima_cache_${cidade.toLowerCase().trim()}`;
  };

  const carregarDados = async (): Promise<void> => {
    setCarregando(true);
    try {
      // Cria um AbortController com timeout para não ficar esperando
      // indefinidamente quando a API estiver offline
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT_MS);

      // Busca na Nuvem (API REST) com timeout
      const resposta = await fetch(
        `${API_URL}/clima?cidade=${encodeURIComponent(cidadeBusca)}`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);

      if (!resposta.ok) {
        throw new Error('Erro na resposta do servidor');
      }
      const dados: Clima = await resposta.json();

      setClima(dados);
      setOffline(false);

      // TODO 4: Persistência no Disco (AsyncStorage) — salva por cidade
      await AsyncStorage.setItem(getCacheKey(cidadeBusca), JSON.stringify(dados));
    } catch (erro) {
      console.log("Erro de rede. Buscando cache local...", erro);

      // TODO 5: Lógica de Falha (Lendo do Disco) — busca o cache da cidade pesquisada
      const cache = await AsyncStorage.getItem(getCacheKey(cidadeBusca));
      if (cache) {
        setClima(JSON.parse(cache));
      } else {
        // Não existe cache para essa cidade específica
        setClima(null);
      }
      setOffline(true);
    } finally {
      setCarregando(false);
    }
  };

  // Função para limpar todo o AsyncStorage (para demonstrar persistência)
  const limparCache = async (): Promise<void> => {
    Alert.alert(
      'Limpar Cache',
      'Tem certeza que deseja limpar todos os dados salvos localmente?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.clear();
            setClima(null);
            setOffline(false);
            Alert.alert('Cache Limpo', 'Todos os dados locais foram removidos. Agora, ao buscar sem a API, nenhum dado será exibido.');
          },
        },
      ]
    );
  };


  // TODO 6: Criar o useEffect como gatilho inicial
  useEffect(() => {
    carregarDados();
  }, []);


  const handleSearch = (): void => {
    carregarDados();
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Título do Aplicativo */}
        <Text style={styles.title}>Clima 🌦️</Text>
        <Text style={styles.subtitle}>TypeScript, Persistência e API REST</Text>

        {/* Formulário de Busca */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            value={cidadeBusca}
            onChangeText={setCidadeBusca}
            placeholder="Digite a cidade (ex: São Paulo)"
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity style={styles.button} onPress={handleSearch}>
            <Text style={styles.buttonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {carregando && (
          <ActivityIndicator size="large" color="#4f46e5" style={{ marginVertical: 20 }} />
        )}

        {clima && !carregando && (
          <View style={{ width: '100%' }}>
            <OfflineAlert isOffline={offline} />

            {/* SimpleCard */}
            <View style={styles.simpleCard}>
              <Text style={styles.simpleCity}>{clima.cidade}</Text>
              <Text style={styles.simpleTemp}>{clima.temperatura}°C</Text>
              <Text style={styles.simpleCond}>{clima.condicao}</Text>
              <Text style={styles.simpleTime}>
                Atualizado: {new Date(clima.dataAtualizacao).toLocaleString('pt-BR')}
              </Text>
            </View>

            {/* <PremiumWeatherCard clima={clima} /> */}
          </View>
        )}

        {!clima && !carregando && offline && (
          <View style={{ width: '100%', alignItems: 'center', marginTop: 20 }}>
            <OfflineAlert isOffline={offline} />
            <Text style={{ color: '#ef4444', textAlign: 'center', marginTop: 10, fontWeight: '600' }}>
              Nenhum dado em cache encontrado. Faça uma busca online primeiro para salvar os dados localmente.
            </Text>
          </View>
        )}

        {!clima && !carregando && !offline && (
          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderText}>
              Clique em buscar para recuperar o clima atual.
            </Text>
          </View>
        )}

        {/* Botão para Limpar Cache (demonstração de persistência) */}
        <TouchableOpacity style={styles.clearButton} onPress={limparCache}>
          <Text style={styles.clearButtonText}> Limpar Cache Local</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 45,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 25,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 52,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1e293b',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  button: {
    height: 52,
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    justifyContent: 'center',
    paddingHorizontal: 20,
    shadowColor: '#4f46e5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  clearButtonText: {
    color: '#dc2626',
    fontSize: 14,
    fontWeight: '600',
  },

  // Estilos Simples codificados durante a aula
  simpleCard: {
    width: '100%',
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    padding: 20,
    marginVertical: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  simpleCity: {
    fontSize: 22,
    fontWeight: '700',
    color: '#334155',
  },
  simpleTemp: {
    fontSize: 48,
    fontWeight: '800',
    color: '#1e293b',
    marginVertical: 5,
  },
  simpleCond: {
    fontSize: 18,
    color: '#64748b',
    fontWeight: '600',
  },
  simpleTime: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 10,
  },
  simpleOnline: {
    color: '#10b981',
    fontWeight: '700',
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },
  simpleOffline: {
    color: '#ef4444',
    fontWeight: '700',
    fontSize: 14,
    marginTop: 10,
    textAlign: 'center',
  },

  // Estilos de Placeholder
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  placeholderText: {
    color: '#94a3b8',
    textAlign: 'center',
    fontSize: 15,
    lineHeight: 22,
  },
});
