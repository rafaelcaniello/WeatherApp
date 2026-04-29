# Clima Tempo

Aplicação de previsão do tempo composta por uma API REST em .NET 9 e uma interface web em Angular 20.

---

## Estrutura do Projeto

```
WeatherApp/
├── WeatherApi/          → Backend em .NET 9
└── weather-app/         → Frontend em Angular 20
```

---

## Como Rodar

### Pré-requisitos

- .NET 9 SDK
- Node.js 20.19+ (nvm)
- Docker (para o banco PostgreSQL)
- Chave de API da OpenWeatherMap

---

### Backend (WeatherApi)

**1. Configure o `appsettings.json`:**

- Altere a propriedade `SUA_SENHA` pela sua senha do banco postgres
- Altere a propriedade `SUA_API_KEY` pela sua chave de API gerada pelo OpenWeatherMap

**2. Execute as migrations e rode a API:**

```bash
cd WeatherApi
dotnet ef database update
dotnet run
```

A API estará disponível em `http://localhost:5127`.
Documentação Swagger em `http://localhost:5127/swagger`.

---

### Frontend (weather-app)

```bash
cd weather-app
nvm use
npm install
npm run start
```

A aplicação estará disponível em `http://localhost:4200`.

---

## Arquitetura Backend

```
Controllers/   → Recebem requisições HTTP e retornam respostas
Services/      → Lógica de negócio (integração com OpenWeatherMap, JWT)
Repositories/  → Acesso ao banco de dados via Entity Framework
Models/        → Entidades mapeadas para tabelas do banco
DTOs/          → Objetos de transferência de dados (entrada/saída da API)
Data/          → Configuração do DbContext (Entity Framework)
Middlewares/   → Tratamento global de erros
```

## Arquitetura Frontend

```
pages/         → Componentes de página (Home, Favorites, Login)
shared/        → Componentes reutilizáveis (WeatherCard, ForecastCard, Navbar)
core/
  services/    → Serviços de dados e estado (Auth, Weather, Favorites)
  models/      → Interfaces TypeScript
  guards/      → Guards de rota (autenticação)
environments/  → Configuração de ambiente (URLs da API)
```

---

## Tecnologias

| Camada    | Tecnologia                        |
|-----------|-----------------------------------|
| Backend   | .NET 9, Entity Framework, BCrypt  |
| Banco     | PostgreSQL (via Docker)           |
| Frontend  | Angular 20, RxJS, Tailwind CSS    |
| Auth      | JWT (JSON Web Token)              |
| Clima     | OpenWeatherMap API                |
