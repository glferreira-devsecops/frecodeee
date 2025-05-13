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

## Observações
- Será necessário obter uma chave da API do Yelp e configurá-la no backend.
- O projeto será hospedado publicamente ao final.

---

## Links
- [Exemplo de referência](https://yoyo44.herokuapp.com/)
- [Documentação da API Yelp](https://www.yelp.com/developers/documentation/v3)