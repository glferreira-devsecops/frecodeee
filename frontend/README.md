# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Como rodar o projeto

1. Instale as dependências:
   npm install

2. Configure as variáveis de ambiente:
   - Copie o arquivo `.env.example` para `.env` e ajuste a variável `VITE_API_URL` para o endereço do backend (ex: https://seu-backend-no-render.onrender.com)

3. Rode o projeto em modo desenvolvimento:
   npm run dev

4. Para build de produção:
   npm run build

5. Para visualizar o build de produção localmente:
   npm run preview

## Integração com API do Yelp
- O frontend consome a API do backend, que por sua vez integra com a API do Yelp para buscar bares.
- Certifique-se de que o backend está configurado com a variável `YELP_API_KEY`.

## Deploy
- Recomenda-se o deploy do frontend em serviços como Vercel, Netlify ou Render.
- Configure a variável de ambiente `VITE_API_URL` para apontar para o backend público.

## Testes
- O projeto utiliza React com Vite e pode ser testado manualmente acessando as funcionalidades principais:
  - Buscar bares por localização
  - Login/autenticação
  - Marcar/remover presença em bares
  - Persistência da busca após login

Para dúvidas, consulte o README principal do projeto.
