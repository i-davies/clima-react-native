// CONFIGURAÇÃO DE IP DA API (TypeScript)
// Substitua o IP abaixo pelo IP local da sua máquina (IPv4)
// Exemplo: 192.168.1.100

const LOCAL_IP: string = "172.16.158.1";

export const API_URL: string = `http://${LOCAL_IP}:3000`;
export default API_URL;
