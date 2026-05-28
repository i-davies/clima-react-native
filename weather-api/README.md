# Weather API - Concurso Docente

Este é um servidor Express simples e leve criado para simular uma API de clima e demonstrar o consumo de APIs no React Native (Expo). Ele inclui documentação interativa com Swagger.

## 🚀 Como Executar

1. Certifique-se de que você está na pasta do projeto `weather-api`.
2. Instale as dependências caso ainda não tenha feito (já instaladas durante a configuração inicial):
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```

O servidor iniciará na porta `3000`.

## 📍 Endereços Úteis

* **API Endpoint (JSON)**: `http://localhost:3000/clima?cidade=Florianopolis`
* **Documentação Swagger**: `http://localhost:3000/api-docs`

## 📡 Testando Rede Local (Importante para o Expo Go)
Para que o aplicativo no seu celular (físico) consiga acessar a API, você deve substituir `localhost` pelo **IP da sua máquina** na rede local.

Exemplo:
`http://192.168.1.100:3000/clima?cidade=Florianopolis`
