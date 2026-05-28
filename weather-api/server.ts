import express, { Request, Response } from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';

const app = express();
app.use(cors());
app.use(express.json());

// Swagger JSON Definition (TypeScript format)
const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Weather API - Concurso Docente",
    version: "1.0.0",
    description: "API REST simplificada em TypeScript para demonstrar o consumo de dados em tempo real e resiliência com cache local (AsyncStorage) no React Native."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor Local"
    }
  ],
  paths: {
    "/clima": {
      get: {
        summary: "Consultar clima de uma cidade",
        description: "Retorna dados climáticos atuais como temperatura, umidade, vento e condição climática.",
        parameters: [
          {
            name: "cidade",
            in: "query",
            description: "Nome da cidade (ex: Florianopolis, Sao Paulo, Rio de Janeiro)",
            required: false,
            schema: {
              type: "string",
              default: "Florianopolis"
            }
          }
        ],
        responses: {
          "200": {
            description: "Dados climáticos retornados com sucesso.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    cidade: { type: "string" },
                    temperatura: { type: "integer" },
                    condicao: { type: "string" },
                    umidade: { type: "integer" },
                    vento: { type: "integer" },
                    dataAtualizacao: { type: "string" }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

// Route for Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

interface ClimaData {
  cidade: string;
  temperatura: number;
  condicao: string;
  umidade: number;
  vento: number;
}

// Weather Database (Mock) - Tipado
const dbClima: Record<string, ClimaData> = {
  "florianopolis": { cidade: "Florianópolis", temperatura: 22, condicao: "Ensolarado", umidade: 65, vento: 12 },
  "sao paulo": { cidade: "São Paulo", temperatura: 19, condicao: "Garoa", umidade: 85, vento: 15 },
  "rio de janeiro": { cidade: "Rio de Janeiro", temperatura: 28, condicao: "Ensolarado", umidade: 60, vento: 10 },
  "porto alegre": { cidade: "Porto Alegre", temperatura: 15, condicao: "Nublado", umidade: 78, vento: 20 },
  "belo horizonte": { cidade: "Belo Horizonte", temperatura: 24, condicao: "Limpo", umidade: 50, vento: 8 },
  "curitiba": { cidade: "Curitiba", temperatura: 14, condicao: "Chuvoso", umidade: 90, vento: 18 },
  "brasilia": { cidade: "Brasília", temperatura: 26, condicao: "Ensolarado", umidade: 35, vento: 7 },
  "salvador": { cidade: "Salvador", temperatura: 27, condicao: "Parcialmente Nublado", umidade: 72, vento: 14 },
  "recife": { cidade: "Recife", temperatura: 29, condicao: "Ensolarado", umidade: 68, vento: 16 },
  "manaus": { cidade: "Manaus", temperatura: 33, condicao: "Chuvoso", umidade: 92, vento: 5 },
  "fortaleza": { cidade: "Fortaleza", temperatura: 30, condicao: "Ensolarado", umidade: 55, vento: 22 },
  "goiania": { cidade: "Goiânia", temperatura: 25, condicao: "Limpo", umidade: 40, vento: 9 },
  "registro": { cidade: "Registro", temperatura: 21, condicao: "Nublado", umidade: 82, vento: 6 },
  "santos": { cidade: "Santos", temperatura: 23, condicao: "Parcialmente Nublado", umidade: 75, vento: 13 },
  "campinas": { cidade: "Campinas", temperatura: 20, condicao: "Garoa", umidade: 80, vento: 11 },
};

// Condições e faixas para gerar dados realistas de cidades não cadastradas
const condicoesPossiveis: string[] = ["Ensolarado", "Nublado", "Parcialmente Nublado", "Chuvoso", "Garoa", "Limpo", "Tempestade"];

// Endpoint
app.get('/clima', (req: Request, res: Response) => {
  const queryCidade = req.query.cidade;
  const cidadeQuery = queryCidade ? queryCidade.toString().toLowerCase().trim() : "florianopolis";
  
  // Remove accents for simple comparison (case-insensitive and accent-insensitive)
  const normalizedCity = cidadeQuery.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  let climaData = dbClima[cidadeQuery];
  
  if (!climaData) {
    // Try matching by normalized name (without accents)
    const keys = Object.keys(dbClima);
    const matchedKey = keys.find(key => key.normalize("NFD").replace(/[\u0300-\u036f]/g, "") === normalizedCity);
    if (matchedKey) {
      climaData = dbClima[matchedKey];
    }
  }

  // Fallback: gera dados variados para cidades não cadastradas
  if (!climaData) {
    const condicao = condicoesPossiveis[Math.floor(Math.random() * condicoesPossiveis.length)];
    climaData = {
      cidade: cidadeQuery.split(' ').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' '),
      temperatura: Math.floor(Math.random() * 20) + 10,  // 10 a 30°C
      condicao,
      umidade: Math.floor(Math.random() * 60) + 30,       // 30% a 90%
      vento: Math.floor(Math.random() * 25) + 3            // 3 a 28 km/h
    };
  }

  // Add timestamp
  const response = {
    ...climaData,
    dataAtualizacao: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  };

  return res.json(response);
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`===================================================`);
  console.log(`  Servidor de Clima (TypeScript) rodando!`);
  console.log(`  Endereço da API: http://localhost:${PORT}/clima`);
  console.log(`  Documentação Swagger: http://localhost:${PORT}/api-docs`);
  console.log(`===================================================`);
});
