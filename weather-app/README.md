# Weather App 

Este é o aplicativo React Native (Expo) preparado em TypeScript para a aula prática de 50 minutos.

## Download expo go no emulador

``https://expo.dev/go?sdkVersion=54&platform=android&device=true``

## 🚀 Pré-requisitos & Execução

1. Certifique-se de estar na pasta `weather-app`.
2. Para que o app se comunique com o servidor API local, você deve alterar o arquivo `src/utils/api.ts` informando o IP local do seu computador.
   * No terminal do Windows, digite: `ipconfig`
   * Copie o valor de **Endereço IPv4** (ex: `192.168.1.XX`).
   * Abra o arquivo [api.ts](file:///c:/Projetos/Concurso/PDM2/weather-app/src/utils/api.ts) e altere a constante `LOCAL_IP` com esse valor.
3. Inicie o servidor do Expo Metro Bundler:
   ```bash
   npm start
   ```
4. No seu smartphone físico, baixe o aplicativo **Expo Go** (disponível no Android e iOS) e certifique-se de que ele está conectado **na mesma rede Wi-Fi** que o computador.
5. Escaneie o QR Code exibido no terminal utilizando a câmera do celular (iOS) ou o próprio app Expo Go (Android).

---

## 📝 Guia de Código da Aula (O que digitar ao vivo em TypeScript)

Abaixo estão os blocos de código correspondentes a cada um dos TODOs definidos no [App.tsx](file:///c:/Projetos/Concurso/PDM2/weather-app/App.tsx).

### 🔌 TODO 1: Importar o AsyncStorage
No topo de `App.tsx`, adicione a importação:
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';
```

### 🧠 TODO 2: Criar os hooks de estado tipados
Dentro do componente `App`, logo após a declaração do `cidadeBusca`:
```typescript
const [clima, setClima] = useState<Clima | null>(null);
const [carregando, setCarregando] = useState<boolean>(false);
const [offline, setOffline] = useState<boolean>(false);
```
*(Lembre-se de descomentar a seção de `ActivityIndicator` no JSX para que o loading funcione).*

### 🌐 TODO 3, 4 e 5: A Lógica de Consumo e Cache Resiliente
Implemente a função `carregarDados`:
```typescript
const carregarDados = async (): Promise<void> => {
  setCarregando(true);
  try {
    // Busca na Nuvem (API REST)
    const resposta = await fetch(`${API_URL}/clima?cidade=${cidadeBusca}`);
    const dados: Clima = await resposta.json();
    
    setClima(dados);
    setOffline(false);
    
    // TODO 4: Persistência no Disco (AsyncStorage)
    await AsyncStorage.setItem('@clima_cache', JSON.stringify(dados));
  } catch (erro) {
    console.log("Erro de rede. Buscando cache local...", erro);
    
    // TODO 5: Lógica de Falha (Lendo do Disco)
    const cache = await AsyncStorage.getItem('@clima_cache');
    if (cache) {
      setClima(JSON.parse(cache));
    }
    setOffline(true);
  } finally {
    setCarregando(false);
  }
};
```

### ⚙️ TODO 6: Criar o useEffect (Gatilho Inicial)
Para que o app comece buscando dados assim que inicia:
```typescript
useEffect(() => {
  carregarDados();
}, []);
```

---

## 🎨 Transição para Componentes Premium (Fechamento)
Para finalizar a aula demonstrando a reatividade e componentização do React Native com TypeScript:

1. No JSX de `App.tsx`, **comente** os blocos do Modo Básico (o card cinza simples e o indicador de conexão simples).
2. **Descomente** o bloco da Área de Exibição Premium:
   ```tsx
   clima && !carregando && (
     <View style={{ width: '100%' }}>
       <OfflineAlert isOffline={offline} />
       <PremiumWeatherCard clima={clima} />
     </View>
   )
   ```
3. Salve o arquivo. O Expo Go recarregará instantaneamente (Fast Refresh) mostrando a interface premium profissional. Explique para a banca:
   > *"Como o React Native opera sob o paradigma de componentes reutilizáveis e o TypeScript garante a integridade dos dados por meio de contratos de interface (a interface Clima), podemos substituir nossa visualização básica por componentes refinados mantendo 100% da lógica e persistência intactas."*
