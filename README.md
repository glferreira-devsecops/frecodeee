# Nightlife Coordination App

Aplicativo full stack JavaScript para coordenação da vida noturna, inspirado em https://yoyo44.herokuapp.com/.

## Funcionalidades
- Visualização de bares na sua área (usuário não autenticado)
- Login/autenticação de usuários
- Usuário autenticado pode indicar presença em um bar
- Usuário autenticado pode remover presença de um bar
- Busca persistente após login
- Integração com API do Yelp para listagem de bares

## Arquitetura
- **Frontend:** React (Vite) + biblioteca de componentes (ex: MUI)
- **Backend:** Node.js (Express)
- **Banco de dados:** MongoDB (para armazenar usuários e presenças)
- **Autenticação:** JWT

## Estrutura de Pastas
- `/frontend` — Aplicação React
- `/backend` — API Node.js/Express

## Como rodar localmente
1. Instale as dependências em cada pasta (`npm install`)
2. Inicie o backend (`cd backend && npm run dev`)
3. Inicie o frontend (`cd frontend && npm run dev`)

## Deploy em Produção
### Backend (Render)

1. Crie um novo serviço Web no Render apontando para a pasta `/backend` deste repositório.
2. Configure as variáveis de ambiente no painel do Render conforme o arquivo `/backend/.env.example`:
   - `MONGO_URI`: string de conexão do MongoDB Atlas ou outro serviço.
   - `JWT_SECRET`: chave secreta para autenticação JWT.
   - `YELP_API_KEY`: chave da API do Yelp.
   - `PORT`: (opcional, Render define automaticamente, mas pode ser 5000).
3. O comando de start já está configurado como `node server.js` no `package.json`.
4. Agora o deploy pode ser automatizado utilizando o arquivo `render.yaml` presente na raiz do projeto. Basta conectar o repositório ao Render e o serviço será criado conforme a configuração desse arquivo.

### Frontend (Render, Vercel ou Netlify)
1. Crie um novo serviço Static Site (Render) ou projeto (Vercel/Netlify) apontando para a pasta `/frontend`.
2. Configure a variável de ambiente `VITE_API_URL` para o endpoint público do backend (ex: `https://seu-backend-no-render.onrender.com`).
3. O comando de build já está configurado como `vite build` e o diretório de saída é `dist`.

### Observações Importantes
- Certifique-se de que o frontend consome o backend pelo domínio público (não localhost).
- Após o deploy, valide o fluxo completo: autenticação, busca de bares, presença, etc.
- Consulte os arquivos `README.md` das pastas `frontend` e `backend` para instruções detalhadas de cada parte.

---
- Será necessário obter uma chave da API do Yelp e configurá-la no backend.
- O projeto será hospedado publicamente ao final.

---

## Links
- [Exemplo de referência](https://yoyo44.herokuapp.com/)
- [Documentação da API Yelp](https://www.yelp.com/developers/documentation/v3)