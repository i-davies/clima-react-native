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

## Simple Card

```
<View style={styles.simpleCard}>
    <Text style={styles.simpleCity}>{clima.cidade}</Text>
    <Text style={styles.simpleTemp}>{clima.temperatura}°C</Text>
    <Text style={styles.simpleCond}>{clima.condicao}</Text>
    <Text style={styles.simpleTime}>
        Atualizado em : {clima.dataAtualizacao}
  </Text>
</View>

```