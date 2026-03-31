# Guia de Setup: Google Ads API + Meta Ads API

Instruções passo-a-passo para configurar e usar ambas as APIs em seu projeto.

---

## 1. GOOGLE ADS API SETUP

### 1.1 Criar Projeto e Habilitar API

1. **Ir para Google Cloud Console**: https://console.cloud.google.com/
2. **Criar novo projeto**:
   - Clicar em "Select a Project" → "New Project"
   - Nome: `Ads-Dashboard` (ou qualquer nome)
   - Clicar "Create"

3. **Habilitar Google Ads API**:
   - Clicar em "APIs & Services" → "Library"
   - Procurar por "Google Ads API"
   - Clicar em "Google Ads API" e depois "Enable"

### 1.2 Obter Developer Token

1. **Acessar Google Ads Manager**: https://ads.google.com/
2. **Navegar para Developer Settings**:
   - Tools & Settings → Tools → API Center → Developer Token
3. **Solicitar Token**:
   - Clicar em "Request Token"
   - Preencher motivo: "Building custom reporting tool"
   - Enviar solicitação

**Status**: Pode levar até 24 horas para aprovação

### 1.3 Configurar OAuth2

1. **Criar credenciais OAuth2**:
   - Google Cloud Console → APIs & Services → Credentials
   - Clicar "Create Credentials" → OAuth 2.0 Client ID
   - Selecionar "Web Application"
   - **Authorized redirect URIs**:
     ```
     http://localhost:3000/callback
     http://localhost:3001/auth/google/callback
     https://seu-dominio.com/auth/google/callback
     ```

2. **Baixar JSON**:
   - Clicar no download (ícone de seta)
   - Guardar em local seguro
   - Copiar `client_id` e `client_secret` para `.env`

### 1.4 Obter Primeiro Access Token

```bash
# 1. Construir URL de autorização
CLIENT_ID="seu_client_id.apps.googleusercontent.com"
REDIRECT_URI="http://localhost:3000/callback"

# Abrir no navegador:
# https://accounts.google.com/o/oauth2/v2/auth?
#   client_id={CLIENT_ID}&
#   redirect_uri={REDIRECT_URI}&
#   response_type=code&
#   scope=https://www.googleapis.com/auth/adwords&
#   access_type=offline

# 2. Google redireciona para: http://localhost:3000/callback?code=XXXXX
# Copiar o code

# 3. Trocar code por tokens
curl -X POST https://oauth2.googleapis.com/token \
  -d "client_id=YOUR_CLIENT_ID" \
  -d "client_secret=YOUR_CLIENT_SECRET" \
  -d "code=YOUR_CODE" \
  -d "grant_type=authorization_code" \
  -d "redirect_uri=http://localhost:3000/callback"

# Resposta:
# {
#   "access_token": "ya29.a0AfH6SMBx...",
#   "refresh_token": "1//0gF7...",
#   "expires_in": 3599,
#   "token_type": "Bearer"
# }
```

### 1.5 .env - Google Ads Configuration

```bash
# Google Ads API
GOOGLE_DEVELOPER_ID=abc123def456ghi789jkl012
GOOGLE_CLIENT_ID=123456789-abcdefghij.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxx
GOOGLE_CUSTOMER_ID=1234567890
GOOGLE_REFRESH_TOKEN=1//0gxxxxxxxxxxxxx
GOOGLE_ACCESS_TOKEN=ya29.a0AfH6xxxxxxxx  # Gerado dinamicamente
```

---

## 2. META MARKETING API SETUP

### 2.1 Criar App Meta

1. **Ir para Meta App Dashboard**: https://developers.facebook.com/apps/
2. **Criar novo app**:
   - Clicar "Create App"
   - App Type: "Business"
   - App Name: `Ads Dashboard`
   - App Contact Email: seu@email.com
   - Clicar "Create App"

3. **Adicionar Marketing API**:
   - Dashboard → Add Product
   - Procurar "Marketing API"
   - Clicar "Set Up"

### 2.2 Criar Access Token

#### Opção 1: Graph Explorer (Testes)

1. **Ir para Graph Explorer**: https://developers.facebook.com/tools/explorer/
2. **Selecionar seu app** no dropdown
3. **Gerar Access Token**:
   - Clicar "Generate Access Token"
   - Selecionar permissões:
     - `ads_read`
     - `ads_management`
     - `business_management`
   - Clicar "Generate"
4. **Copiar token** para `.env`

**Validade**: 60 dias (requer renovação manual ou via refresh)

#### Opção 2: OAuth2 Flow (Produção)

```bash
# 1. Obter Authorization Code
https://www.facebook.com/v25.0/dialog/oauth?
  client_id=YOUR_APP_ID&
  redirect_uri=https://seu-dominio.com/auth/callback&
  scope=ads_read,ads_management,business_management&
  response_type=code

# 2. Facebook redireciona para: https://seu-dominio.com/auth/callback?code=XXXXX
# Copiar o code

# 3. Trocar code por access token
curl -X POST https://graph.facebook.com/v25.0/oauth/access_token \
  -d "client_id=YOUR_APP_ID" \
  -d "client_secret=YOUR_APP_SECRET" \
  -d "code=YOUR_CODE" \
  -d "redirect_uri=https://seu-dominio.com/auth/callback"

# Resposta:
# {
#   "access_token": "EAABsJjlng5cBAPz...",
#   "token_type": "bearer",
#   "expires_in": 5184000
# }
```

### 2.3 Encontrar Ad Account ID

1. **Ir para Meta Ads Manager**: https://business.facebook.com/
2. **Clicar em Settings** (engrenagem) → **Account Settings**
3. **Ad Accounts** → Selecionar conta
4. **Copiar Ad Account ID** (formato: `act_1234567890`)

### 2.4 .env - Meta Configuration

```bash
# Meta Marketing API
META_APP_ID=123456789
META_APP_SECRET=abc123def456ghi789jkl012mno345
META_ACCESS_TOKEN=EAABsJjlng5cBAPzxxxxxxxx
META_AD_ACCOUNT_ID=act_1234567890
```

---

## 3. INSTALAÇÃO E DEPENDÊNCIAS

### 3.1 npm dependencies

```bash
npm install axios
npm install facebook-nodejs-business-sdk
npm install dotenv
npm install -D typescript @types/node

# ou com yarn
yarn add axios facebook-nodejs-business-sdk dotenv
yarn add -D typescript @types/node
```

### 3.2 tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist", "**/*.test.ts"]
}
```

### 3.3 Estrutura de Diretórios

```
projeto/
├── src/
│   ├── clients/
│   │   ├── google-ads.ts
│   │   └── meta-ads.ts
│   ├── handlers/
│   │   └── rate-limit.ts
│   ├── consolidators/
│   │   └── metrics.ts
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── .env
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## 4. ARQUIVO .env COMPLETO

Crie `.env` na raiz do projeto:

```bash
# ========================================
# Google Ads API Configuration
# ========================================
GOOGLE_DEVELOPER_ID=abc123def456ghi789jkl012
GOOGLE_CLIENT_ID=123456789-abcdefghij.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxxxxxxxxxxxxxxx
GOOGLE_CUSTOMER_ID=1234567890
GOOGLE_REFRESH_TOKEN=1//0gxxxxxxxxxxxxx
GOOGLE_ACCESS_TOKEN=ya29.a0AfH6xxxxxxxx

# ========================================
# Meta Marketing API Configuration
# ========================================
META_APP_ID=123456789
META_APP_SECRET=abc123def456ghi789jkl012
META_ACCESS_TOKEN=EAABsJjlng5cBAPzxxxxxxxx
META_AD_ACCOUNT_ID=act_1234567890

# ========================================
# Application Settings
# ========================================
NODE_ENV=development
LOG_LEVEL=debug
```

### Nunca fazer commit de .env!

```bash
# .gitignore
.env
.env.local
.env.*.local
*.log
node_modules/
dist/
.DS_Store
```

---

## 5. TESTE INICIAL

### 5.1 Script de Teste

Criar `src/test.ts`:

```typescript
import dotenv from 'dotenv';
import { GoogleAdsClient } from './clients/google-ads';
import { MetaAdsClient } from './clients/meta-ads';

dotenv.config();

async function test() {
  console.log('Testing Google Ads API...');
  try {
    const googleClient = new GoogleAdsClient({
      developerId: process.env.GOOGLE_DEVELOPER_ID!,
      customerId: process.env.GOOGLE_CUSTOMER_ID!,
      accessToken: process.env.GOOGLE_ACCESS_TOKEN!
    });

    const campaigns = await googleClient.getCampaigns();
    console.log('✓ Google Ads API OK');
    console.log(`Found ${campaigns.length} campaigns`);
  } catch (error) {
    console.error('✗ Google Ads API ERROR:', error);
  }

  console.log('\nTesting Meta Ads API...');
  try {
    const metaClient = new MetaAdsClient({
      accessToken: process.env.META_ACCESS_TOKEN!,
      adAccountId: process.env.META_AD_ACCOUNT_ID!
    });

    const campaigns = await metaClient.getCampaigns();
    console.log('✓ Meta Ads API OK');
    console.log(`Found ${campaigns.length} campaigns`);
  } catch (error) {
    console.error('✗ Meta Ads API ERROR:', error);
  }
}

test();
```

### 5.2 Executar Teste

```bash
npx ts-node src/test.ts
```

**Saída esperada**:
```
Testing Google Ads API...
✓ Google Ads API OK
Found 5 campaigns

Testing Meta Ads API...
✓ Meta Ads API OK
Found 3 campaigns
```

---

## 6. TROUBLESHOOTING

### Google Ads API

| Erro | Solução |
|------|---------|
| `INVALID_ARGUMENT` | Developer Token inválido ou não aprovado |
| `PERMISSION_DENIED` | Refresh Token expirado, renovar via Google |
| `RESOURCE_TEMPORARILY_EXHAUSTED` | Rate limit atingido, aguardar |
| `INVALID_CUSTOMER_ID` | Customer ID inválido, verificar formato |

### Meta Ads API

| Erro | Solução |
|------|---------|
| `400 Bad Request` | Access Token expirado, gerar novo |
| `401 Unauthorized` | App ID/Secret inválido |
| `403 Forbidden` | Permissões insuficientes (adicionar scopes) |
| `429 Too Many Requests` | Rate limit atingido, aguardar 60s |
| `OAuthException` | Token inválido ou conta desativada |

### Debug Mode

```bash
export DEBUG=*
export AIOS_DEBUG=true
npm run dev
```

---

## 7. BOAS PRÁTICAS DE SEGURANÇA

### 7.1 Gerenciar Tokens

**Google Refresh Token**:
- Válido indefinidamente
- Guardar em `.env` ou variável de ambiente
- Nunca fazer commit
- Usar para gerar novos Access Tokens

**Meta Access Token**:
- Válido por 60 dias
- Renovar automaticamente via cron job
- Guardar em banco de dados (com criptografia)
- Implementar refresh automático

### 7.2 Exemplo: Renovação Automática

```typescript
import cron from 'node-cron';

class TokenManager {
  private googleClient: GoogleAdsClient;

  // Renovar Google Token a cada 48 horas
  setupAutoRefresh() {
    cron.schedule('0 */48 * * *', async () => {
      try {
        const newToken = await this.googleClient.refreshAccessToken();
        process.env.GOOGLE_ACCESS_TOKEN = newToken;
        console.log('✓ Google token renovado');
      } catch (error) {
        console.error('✗ Erro ao renovar token:', error);
      }
    });
  }
}
```

### 7.3 Rate Limiting

Implementar em production:

```typescript
// rate-limiter.ts
export class GoogleRateLimiter {
  private qpsLimit = 10;
  private queue: Array<() => Promise<any>> = [];
  private lastRequestTime = 0;

  async execute<T>(fn: () => Promise<T>): Promise<T> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    const minInterval = 1000 / this.qpsLimit;

    if (timeSinceLastRequest < minInterval) {
      await new Promise(resolve =>
        setTimeout(resolve, minInterval - timeSinceLastRequest)
      );
    }

    this.lastRequestTime = Date.now();
    return fn();
  }
}
```

---

## 8. PRÓXIMOS PASSOS

1. **Setup Completo**: Seguir seções 1-5 acima
2. **Implementar Clients**: Usar código em `ADS_API_EXAMPLES.ts`
3. **Adicionar Rate Limiting**: Usar `RateLimitHandler` para ambas APIs
4. **Consolidar Métricas**: Usar `MetricsConsolidator`
5. **Monitorar e Logs**: Adicionar sistema de logging estruturado
6. **Testes Automatizados**: Escrever testes para cada endpoint
7. **CI/CD**: Configurar GitHub Actions para deploy

---

## 9. RECURSOS ADICIONAIS

- **Google Ads API Docs**: https://developers.google.com/google-ads/api/docs/start
- **Meta Marketing API Docs**: https://developers.facebook.com/docs/marketing-api
- **GAQL Query Language**: https://developers.google.com/google-ads/api/docs/query/overview
- **Meta Graph API Explorer**: https://developers.facebook.com/tools/explorer/
- **Rate Limits Guide**: https://developers.facebook.com/docs/marketing-api/overview/rate-limiting/

---

**Última atualização**: 2025-03-26
