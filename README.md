# Divino Pães - API (CRUD de Produtos)

Back-end da OAT de Desenvolvimento de APIs. Node.js + Express + MongoDB (Mongoose).
Documentação Swagger em `/api-docs`.

## Rodar local
1. `cd backend && npm install`
2. Copie `.env.example` para `.env` e preencha `MONGODB_URI` (MongoDB Atlas)
3. (opcional) `npm run seed` para cadastrar os 5 produtos do site
4. `npm start` -> http://localhost:3000/api-docs

## Endpoints
| Método | Rota | Descrição |
|---|---|---|
| POST | /produtos | Cria produto |
| GET | /produtos | Lista produtos (`?nome=`) |
| GET | /produtos/:id | Busca por ID |
| PUT | /produtos/:id | Atualiza |
| DELETE | /produtos/:id | Remove |

Body de exemplo (POST/PUT):
```json
{ "nome": "Pão Francês", "descricao": "Fresquinho", "preco": 0.8, "imagem": "https://exemplo.com/pao.jpg", "disponivel": true }
```

## Deploy (Vercel)
Importar o repositório, definir **Root Directory = backend** e a variável de ambiente `MONGODB_URI`.
