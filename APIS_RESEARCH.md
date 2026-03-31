# Pesquisa: APIs de Anúncios (Google Ads + Meta Ads) - 2024/2025

## Sumário Executivo

Este documento contém informações atualizadas sobre as duas principais plataformas de anúncios digitais: **Google Ads API** e **Meta Marketing API (Facebook/Instagram)**. Inclui autenticação, endpoints, rate limits, SDKs para Node.js/TypeScript e exemplos práticos.

---

## 1. GOOGLE ADS API

### 1.1 Informações Gerais

- **Versão Atual**: v17+ (compatível com v16, v15)
- **Tipo de Cliente**: Para desenvolvedores que querem gerenciar contas Google Ads em larga escala
- **Caso de Uso Ideal**: Automação de gestão de contas, relatórios personalizados, gestão baseada em inventário
- **Documentação Official**: https://developers.google.com/google-ads/api/docs/start

### 1.2 Autenticação

#### Requisitos Pré-Requisitos
1. **Developer Token** - Você precisa solicitar um token de desenvolvedor no Google Ads
2. **Client Customer ID** - ID da conta (10 dígitos)
3. **OAuth2 Credentials** - Para ler/gerenciar contas de terceiros

#### Fluxo OAuth2

```
GET https://accounts.google.com/o/oauth2/v2/auth?
  client_id=YOUR_CLIENT_ID&
  redirect_uri=YOUR_REDIRECT_URI&
  response_type=code&
  scope=https://www.googleapis.com/auth/adwords&
  access_type=offline
```

#### Obtenção de Access Token

```bash
POST https://oauth2.googleapis.com/token
Content-Type: application/x-www-form-urlencoded

code=AUTHORIZATION_CODE&
client_id=YOUR_CLIENT_ID&
client_secret=YOUR_CLIENT_SECRET&
redirect_uri=YOUR_REDIRECT_URI&
grant_type=authorization_code
```

**Resposta:**
```json
{
  "access_token": "ya29.a0AfH6SMBx...",
  "expires_in": 3599,
  "refresh_token": "1//0gF7...",
  "scope": "https://www.googleapis.com/auth/adwords",
  "token_type": "Bearer"
}
```

### 1.3 Endpoints Principais

#### Base URL
```
https://googleads.googleapis.com/v17
```

#### Endpoints para Campanhas
```
GET /customers/{customer_id}/campaigns                          # Listar campanhas
GET /customers/{customer_id}/campaigns:search                   # Buscar com filtros
POST /customers/{customer_id}/campaigns:mutate                  # Criar/Atualizar
```

#### Endpoints para Métricas/Relatórios
```
GET /customers/{customer_id}/googleAdsFields                    # Metadados de campos
POST /customers/{customer_id}/googleAds:searchStream            # Stream de relatórios
GET /customers/{customer_id}/adGroupAds:search                  # Anúncios por grupo
```

#### Endpoints para Contas
```
GET /customers/{customer_id}/customerAssets                     # Ativos da conta
GET /customers/{customer_id}/accountLinks                       # Links de contas
```

### 1.4 Rate Limits

#### Limite de Taxa
- **Modelo**: Queries Per Second (QPS) por Customer ID + Developer Token
- **Limite Padrão**: Varia por nível de acesso
  - **Standard Access**: Operações ilimitadas por dia para a maioria dos serviços
  - **Advanced Access**: Limite compartilhado com outros desenvolvedores

#### Quotas Diárias
- **Operações GET/Buscas**: Incluídas no quota diário
- **Mutações**: Máximo 10.000 operações por requisição, todas contam no quota diário
- **Erro de Limite**: `RESOURCE_TEMPORARILY_EXHAUSTED`

#### Boas Práticas
1. **Batch Operations**: Consolidar múltiplas operações em uma única requisição
   ```
   Exemplo: 10.000 atualizações de status em 1 mutação vs 10.000 requisições
   ```

2. **Client-Side Rate Limiting**: Implementar limitador de QPS em threads/processos

3. **SearchStream**: Para grandes volumes de dados, usar streaming em vez de paginação

### 1.5 Node.js/TypeScript SDK

#### Google Ads API Node.js (Community)

Não existe SDK oficial do Google para Node.js, mas há alternativas:

1. **google-ads-api** (Community Package)
   ```bash
   npm install google-ads-api
   ```

2. **Usar a REST API + axios/fetch** (Recomendado para TypeScript)
   ```bash
   npm install axios
   ```

#### Exemplo REST com Axios/TypeScript

```typescript
import axios, { AxiosInstance } from 'axios';

interface GoogleAdsConfig {
  developerId: string;
  clientId: string;
  customerId: string;
  accessToken: string;
  refreshToken?: string;
}

class GoogleAdsClient {
  private client: AxiosInstance;
  private config: GoogleAdsConfig;

  constructor(config: GoogleAdsConfig) {
    this.config = config;
    this.client = axios.create({
      baseURL: 'https://googleads.googleapis.com/v17',
      headers: {
        'Authorization': `Bearer ${config.accessToken}`,
        'developer-token': config.developerId,
        'login-customer-id': config.customerId,
        'Content-Type': 'application/json'
      }
    });
  }

  async getCampaigns(): Promise<any> {
    const query = `
      SELECT
        campaign.id,
        campaign.name,
        campaign.status,
        metrics.impressions,
        metrics.clicks,
        metrics.cost_micros
      FROM campaign
      WHERE campaign.status != REMOVED
      LIMIT 10
    `;

    try {
      const response = await this.client.post(
        `/customers/${this.config.customerId}/googleAds:search`,
        { query }
      );
      return response.data.results;
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      throw error;
    }
  }

  async createCampaign(name: string): Promise<any> {
    const operation = {
      create: {
        name: name,
        status: 'PAUSED',
        status_: 'PAUSED'
      }
    };

    try {
      const response = await this.client.post(
        `/customers/${this.config.customerId}/campaigns:mutate`,
        { operations: [operation] }
      );
      return response.data.results[0];
    } catch (error) {
      console.error('Error creating campaign:', error);
      throw error;
    }
  }

  async getMetrics(campaignId: string): Promise<any> {
    const query = `
      SELECT
        campaign.id,
        campaign.name,
        metrics.impressions,
        metrics.clicks,
        metrics.conversions,
        metrics.cost_micros,
        metrics.average_cpc
      FROM campaign
      WHERE campaign.id = ${campaignId}
    `;

    try {
      const response = await this.client.post(
        `/customers/${this.config.customerId}/googleAds:search`,
        { query }
      );
      return response.data.results[0];
    } catch (error) {
      console.error('Error fetching metrics:', error);
      throw error;
    }
  }
}

export default GoogleAdsClient;
```

#### GAQL (Google Ads Query Language)

A Google usa uma linguagem de query proprietária:

```gaql
SELECT
  campaign.id,
  campaign.name,
  campaign.status,
  metrics.impressions,
  metrics.clicks,
  metrics.cost_micros
FROM campaign
WHERE campaign.status != REMOVED
ORDER BY campaign.id
LIMIT 100
```

### 1.6 Estrutura de Dados Retornada

#### Exemplo de Resposta - Campanhas

```json
{
  "results": [
    {
      "campaign": {
        "resourceName": "customers/1234567890/campaigns/87654321",
        "id": "87654321",
        "name": "Summer Sale Campaign",
        "status": "ENABLED",
        "advertisingChannelType": "SEARCH",
        "startDate": "20250101",
        "endDate": "20250630"
      },
      "metrics": {
        "impressions": "1500000",
        "clicks": "45000",
        "conversions": "1200",
        "costMicros": "450000000",
        "averageCpc": "10000"
      }
    }
  ]
}
```

#### Exemplo de Resposta - Contas

```json
{
  "results": [
    {
      "customer": {
        "resourceName": "customers/1234567890",
        "id": "1234567890",
        "descriptiveName": "My Ads Account",
        "status": "ENABLED",
        "timeZone": "America/New_York",
        "currencyCode": "USD"
      }
    }
  ]
}
```

---

## 2. META MARKETING API (FACEBOOK/INSTAGRAM)

### 2.1 Informações Gerais

- **Versão Atual**: v25.0 (lançada 2025)
- **Plataformas**: Facebook, Instagram, Messenger, WhatsApp
- **Tipo de Cliente**: Desenvolvedores que constroem ferramentas para gerenciar anúncios
- **Documentação Official**: https://developers.facebook.com/docs/marketing-api

### 2.2 Autenticação

#### Requisitos Pré-Requisitos
1. **Meta Developer Account**: Conta de desenvolvedor no Meta for Developers
2. **App ID e App Secret**: Criados no Meta App Dashboard
3. **Ad Account ID**: ID da conta de anúncios (format: `act_XXXXXXX`)
4. **Business Manager** (Recomendado)

#### Fluxo OAuth2

```
GET https://www.facebook.com/v25.0/dialog/oauth?
  client_id=YOUR_APP_ID&
  redirect_uri=YOUR_REDIRECT_URI&
  scope=ads_management,ads_read,business_management&
  response_type=code
```

**Importante**: Adicionar barra no final da URL (ex: `http://www.example.com/`)

#### Obtenção de Access Token

```bash
POST https://graph.facebook.com/v25.0/oauth/access_token
Content-Type: application/x-www-form-urlencoded

client_id=YOUR_APP_ID&
client_secret=YOUR_APP_SECRET&
code=AUTHORIZATION_CODE&
redirect_uri=YOUR_REDIRECT_URI
```

**Resposta:**
```json
{
  "access_token": "EAABsJjlng5cBAPz...",
  "token_type": "bearer",
  "expires_in": 5184000
}
```

#### Tipos de Access Token

1. **User Access Token**: Válido por 60 dias, requer renovação
2. **App Access Token**: Válido indefinidamente, para servidor-para-servidor
3. **Page Access Token**: Para operações específicas de página

#### Permissões Necessárias

```
ads_read       # Ler relatórios de anúncios
ads_management # Ler e gerenciar anúncios
business_management  # Gerenciar conta e permissões
leads_retrieval      # Acessar leads de Lead Ads
```

#### Níveis de Acesso

1. **Standard Access**: Aprovado automaticamente, volumes limitados
2. **Advanced Access**: Requer aprovação, necessário para produção
   - Manter mínimo 1.500 requisições bem-sucedidas a cada 15 dias
   - Taxa de erro < 15% nos últimos 15 dias
   - Verificação de negócio obrigatória

### 2.3 Endpoints Principais

#### Base URL
```
https://graph.facebook.com/v25.0
```

#### Campanhas
```
GET /{ad_account_id}/campaigns                    # Listar
POST /{ad_account_id}/campaigns                   # Criar
GET /{campaign_id}                                # Detalhes
POST /{campaign_id}                               # Atualizar
DELETE /{campaign_id}                             # Deletar
GET /{campaign_id}/insights                       # Métricas
```

#### Ad Sets (Conjuntos de Anúncios)
```
GET /{ad_account_id}/adsets
POST /{ad_account_id}/adsets
GET /{adset_id}/insights
```

#### Ads (Anúncios)
```
GET /{ad_account_id}/ads
POST /{ad_account_id}/ads
GET /{ad_id}/insights
```

#### Insights (Métricas)
```
GET /{campaign_id}/insights?fields=spend,impressions,clicks
GET /{adset_id}/insights?time_range={"since":"2025-01-01","until":"2025-01-31"}
GET /{ad_id}/insights?breakdowns=country,device_type
```

#### Contas
```
GET /{ad_account_id}                             # Detalhes da conta
GET /{ad_account_id}/adaccounts                  # Subconta
GET /{ad_account_id}/users                       # Usuários da conta
```

### 2.4 Rate Limits

#### Sistema de Pontos (Score-Based)

Meta usa um sistema de quota baseado em **pontos**:

| Operação | Custo |
|----------|-------|
| GET (read) | 1 ponto |
| POST (write) | 3 pontos |
| DELETE | 1 ponto |

#### Quotas por Tier

| Tier | Pontos por Hora | Limite Real |
|------|-----------------|-------------|
| Development | 200 pontos/hora | ~100-200 requisições |
| Standard | 9.000 pontos/hora | ~3.000 requisições/hora |

#### Limites Específicos

- **Real-time Mutation Limit**: 100 QPS para POST (criar/editar campanhas)
- **Custom Audience Quota**: 5.000-700.000 pontos/hora (varia por tier)
- **Charge por Audience Ativa**: +40 pontos/hora por audience ativa

#### Erro de Limite
```
HTTP 429 Too Many Requests
X-Business-Use-Case: (utilização %)
X-Ad-Account-Usage: (tempo de recuperação)
```

**Throttling Duration**:
- Development: 300 segundos de bloqueio
- Standard: 60 segundos de bloqueio

#### Boas Práticas

1. **Batch Requests**: Consolidar operações
   ```
   Em vez de 300 chamadas individuais, fazer 1 batch request
   Reduz uso de pontos significativamente
   ```

2. **Async Processing**: Usar `async=true` para operações grandes
   ```bash
   POST /{ad_account_id}/campaigns?async=true
   ```

3. **Monitorar Headers**:
   ```
   X-Business-Use-Case: XX%
   X-Ad-Account-Usage: YYZ (estimated time to regain full capacity)
   ```

### 2.5 Node.js/TypeScript SDK

#### Facebook Business SDK para Node.js

**Instalação**:
```bash
npm install facebook-nodejs-business-sdk
```

**Repositório**: https://github.com/facebook/facebook-nodejs-business-sdk

**Inicialização**:
```typescript
import * as FacebookAdsApi from 'facebook-nodejs-business-sdk';

const accessToken = process.env.FACEBOOK_ACCESS_TOKEN;
const appSecret = process.env.FACEBOOK_APP_SECRET;
const api = FacebookAdsApi.FacebookAdsApi.init(accessToken);
const showPromise = true;

// Definir app secret (opcional, para validação de webhook)
if (appSecret) {
  api.setAppSecret(appSecret);
}
```

#### Exemplo Completo: TypeScript

```typescript
import * as FacebookAdsApi from 'facebook-nodejs-business-sdk';

interface AdAccountConfig {
  accessToken: string;
  adAccountId: string;  // format: "act_1234567890"
}

class MetaAdsClient {
  private api: any;
  private adAccountId: string;

  constructor(config: AdAccountConfig) {
    this.adAccountId = config.adAccountId;
    this.api = FacebookAdsApi.FacebookAdsApi.init(config.accessToken);
  }

  // Listar Campanhas
  async getCampaigns(): Promise<any> {
    const AdAccount = FacebookAdsApi.AdAccount;
    const Campaign = FacebookAdsApi.Campaign;

    const account = new AdAccount(this.adAccountId);

    try {
      const campaigns = await account.getCampaigns([
        Campaign.Fields.id,
        Campaign.Fields.name,
        Campaign.Fields.status,
        Campaign.Fields.objective,
        Campaign.Fields.budget_remaining,
        Campaign.Fields.daily_budget
      ]);

      return campaigns.map((campaign: any) => ({
        id: campaign.id,
        name: campaign.name,
        status: campaign.status,
        objective: campaign.objective,
        budgetRemaining: campaign.budget_remaining,
        dailyBudget: campaign.daily_budget
      }));
    } catch (error) {
      console.error('Error fetching campaigns:', error);
      throw error;
    }
  }

  // Criar Campanha
  async createCampaign(name: string, objective: string): Promise<any> {
    const AdAccount = FacebookAdsApi.AdAccount;
    const Campaign = FacebookAdsApi.Campaign;

    const account = new AdAccount(this.adAccountId);

    try {
      const campaign = await account.createCampaign([], {
        [Campaign.Fields.name]: name,
        [Campaign.Fields.objective]: objective,  // e.g., 'REACH', 'IMPRESSIONS', 'APP_INSTALLS'
        [Campaign.Fields.status]: Campaign.Status.paused,
        [Campaign.Fields.special_ad_categories]: []
      });

      return {
        id: campaign.id,
        name: campaign.name,
        status: campaign.status
      };
    } catch (error) {
      console.error('Error creating campaign:', error);
      throw error;
    }
  }

  // Obter Métricas
  async getCampaignMetrics(campaignId: string): Promise<any> {
    const Campaign = FacebookAdsApi.Campaign;
    const campaign = new Campaign(campaignId);

    try {
      const insights = await campaign.getInsights([
        'spend',
        'impressions',
        'clicks',
        'conversions',
        'cpc',
        'cpm',
        'ctr'
      ], {
        date_preset: 'last_7d'  // últimos 7 dias
      });

      if (insights.length > 0) {
        return insights[0];
      }
      return null;
    } catch (error) {
      console.error('Error fetching campaign metrics:', error);
      throw error;
    }
  }

  // Listar Ad Sets
  async getAdSets(campaignId: string): Promise<any> {
    const Campaign = FacebookAdsApi.Campaign;
    const AdSet = FacebookAdsApi.AdSet;

    const campaign = new Campaign(campaignId);

    try {
      const adsets = await campaign.getAdsets([
        AdSet.Fields.id,
        AdSet.Fields.name,
        AdSet.Fields.status,
        AdSet.Fields.daily_budget,
        AdSet.Fields.lifetime_budget
      ]);

      return adsets;
    } catch (error) {
      console.error('Error fetching ad sets:', error);
      throw error;
    }
  }

  // Pausar Campanha
  async pauseCampaign(campaignId: string): Promise<any> {
    const Campaign = FacebookAdsApi.Campaign;
    const campaign = new Campaign(campaignId);

    try {
      await campaign.update({
        status: Campaign.Status.paused
      });

      return { success: true, campaignId };
    } catch (error) {
      console.error('Error pausing campaign:', error);
      throw error;
    }
  }

  // Batch Request (melhor para performance)
  async batchUpdateBudgets(updates: Array<{campaignId: string, budget: number}>): Promise<any> {
    const Campaign = FacebookAdsApi.Campaign;
    const batch = api.BatchRequest();

    updates.forEach(update => {
      const campaign = new Campaign(update.campaignId);
      batch.addRequest(
        campaign.update({
          daily_budget: update.budget * 100  // em centavos
        })
      );
    });

    try {
      return await batch.execute();
    } catch (error) {
      console.error('Error in batch update:', error);
      throw error;
    }
  }
}

export default MetaAdsClient;
```

#### Padrões de Uso do SDK

**Campos de Objeto**:
```typescript
// Em vez de strings mágicas, usar enums
import { Campaign } from 'facebook-nodejs-business-sdk';

// Correto:
[Campaign.Fields.name]

// Incorreto:
{ 'name': 'Campaign Name' }
```

**Paginação**:
```typescript
const campaigns = await account.getCampaigns();

// Cursor-based pagination
if (campaigns.hasNext()) {
  const nextPage = await campaigns.next();
}

if (campaigns.hasPrevious()) {
  const prevPage = await campaigns.previous();
}
```

**Async Patterns**:
```typescript
// Suporta async/await
const campaigns = await account.getCampaigns([...]);

// Também suporta Promises
account.getCampaigns([...]).then(campaigns => {
  console.log(campaigns);
});
```

### 2.6 Estrutura de Dados Retornada

#### Exemplo - Listar Campanhas

```json
{
  "data": [
    {
      "id": "120839...",
      "name": "Summer Sale Campaign",
      "status": "ACTIVE",
      "objective": "CONVERSIONS",
      "daily_budget": 50000,
      "budget_remaining": 1234567,
      "updated_time": "2025-03-26T15:30:00+0000",
      "created_time": "2025-01-15T10:00:00+0000"
    },
    {
      "id": "120840...",
      "name": "Brand Awareness",
      "status": "PAUSED",
      "objective": "REACH",
      "lifetime_budget": 10000000,
      "updated_time": "2025-03-20T08:15:00+0000"
    }
  ],
  "paging": {
    "cursors": {
      "before": "QVFIUjNV...",
      "after": "QVFIUl4T..."
    }
  }
}
```

#### Exemplo - Insights (Métricas)

```json
{
  "data": [
    {
      "campaign_id": "120839...",
      "campaign_name": "Summer Sale",
      "spend": "1250.50",
      "impressions": "45000",
      "clicks": "1500",
      "conversions": "120",
      "cpc": "0.83",
      "cpm": "27.79",
      "ctr": "3.33",
      "date_start": "2025-03-20",
      "date_stop": "2025-03-26"
    }
  ]
}
```

#### Exemplo - Ad Set Completo

```json
{
  "id": "120841...",
  "name": "Audience Segment A",
  "campaign_id": "120839...",
  "status": "ACTIVE",
  "daily_budget": 25000,
  "lifetime_budget": null,
  "targeting": {
    "geo_locations": {
      "countries": ["US", "BR"]
    },
    "age_min": 18,
    "age_max": 65,
    "genders": [1, 2],
    "flexible_spec": [
      {
        "interests": [
          {"name": "Fashion", "id": "6003107"},
          {"name": "Shopping", "id": "6003139"}
        ]
      }
    ]
  },
  "optimization_goal": "CONVERSIONS",
  "billing_event": "IMPRESSIONS",
  "bid_strategy": "LOWEST_COST_WITH_BID_CAP",
  "bid_amount": 100
}
```

---

## 3. COMPARAÇÃO: GOOGLE ADS vs META ADS

| Aspecto | Google Ads API | Meta Marketing API |
|---------|-----------------|-------------------|
| **Linguagem Query** | GAQL (proprietária) | GraphQL / REST |
| **SDK Node.js Oficial** | ❌ Não | ✅ Sim (facebook-nodejs-business-sdk) |
| **Autenticação** | OAuth2 + Developer Token | OAuth2 apenas |
| **Tier de Acesso** | Standard / Advanced | Development / Standard |
| **Rate Limiting** | QPS + Quota Diária | Sistema de Pontos (Score) |
| **Limite Padrão** | Ilimitado (Standard) | 9.000 pontos/hora |
| **Mutação em Batch** | Até 10.000 ops/req | Sem limite explícito |
| **Suporte REST** | ✅ Sim | ✅ Sim (Graph API) |
| **Documentação** | Excelente | Excelente |
| **Curva de Aprendizado** | Média (GAQL) | Baixa (REST/GraphQL) |
| **Plataformas** | Google Search/Display | Facebook/Instagram/Messenger/WhatsApp |

---

## 4. EXEMPLOS PRÁTICOS

### 4.1 Autenticação Centralizada (Ambas APIs)

```typescript
// auth-manager.ts
interface AuthConfig {
  google?: {
    developerId: string;
    clientId: string;
    clientSecret: string;
    refreshToken: string;
  };
  meta?: {
    appId: string;
    appSecret: string;
    accessToken: string;
  };
}

class AdsAuthManager {
  private googleConfig: AuthConfig['google'];
  private metaConfig: AuthConfig['meta'];

  constructor(config: AuthConfig) {
    this.googleConfig = config.google;
    this.metaConfig = config.meta;
  }

  // Renovar Google Token
  async refreshGoogleToken(): Promise<string> {
    const response = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: this.googleConfig.clientId,
        client_secret: this.googleConfig.clientSecret,
        refresh_token: this.googleConfig.refreshToken,
        grant_type: 'refresh_token'
      }).toString()
    });

    const data = await response.json();
    return data.access_token;
  }

  // Validar Meta Token (opcional)
  async validateMetaToken(): Promise<boolean> {
    const response = await fetch(
      `https://graph.facebook.com/v25.0/debug_token?input_token=${this.metaConfig.accessToken}&access_token=${this.metaConfig.accessToken}`
    );
    const data = await response.json();
    return data.data?.is_valid || false;
  }
}

export default AdsAuthManager;
```

### 4.2 Consolidação de Métricas

```typescript
// metrics-aggregator.ts
interface AggregatedMetrics {
  platform: 'google' | 'meta';
  campaignId: string;
  campaignName: string;
  spend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  cpc: number;
  cpm: number;
  roas?: number;
}

class MetricsAggregator {
  async getGoogleMetrics(client: GoogleAdsClient, campaignId: string): Promise<AggregatedMetrics> {
    const metrics = await client.getMetrics(campaignId);

    return {
      platform: 'google',
      campaignId: metrics.campaign.id,
      campaignName: metrics.campaign.name,
      spend: parseInt(metrics.metrics.costMicros) / 1_000_000,
      impressions: parseInt(metrics.metrics.impressions),
      clicks: parseInt(metrics.metrics.clicks),
      conversions: parseInt(metrics.metrics.conversions),
      cpc: parseInt(metrics.metrics.averageCpc) / 1_000_000,
      cpm: (parseInt(metrics.metrics.costMicros) / parseInt(metrics.metrics.impressions)) * 1_000_000
    };
  }

  async getMetaMetrics(client: MetaAdsClient, campaignId: string): Promise<AggregatedMetrics> {
    const insights = await client.getCampaignMetrics(campaignId);

    return {
      platform: 'meta',
      campaignId,
      campaignName: insights.campaign_name,
      spend: parseFloat(insights.spend),
      impressions: parseInt(insights.impressions),
      clicks: parseInt(insights.clicks),
      conversions: parseInt(insights.conversions),
      cpc: parseFloat(insights.cpc),
      cpm: parseFloat(insights.cpm)
    };
  }

  async consolidateMetrics(
    googleCampaigns: string[],
    metaCampaigns: string[],
    googleClient: GoogleAdsClient,
    metaClient: MetaAdsClient
  ): Promise<AggregatedMetrics[]> {
    const results: AggregatedMetrics[] = [];

    // Google Ads
    for (const campaignId of googleCampaigns) {
      try {
        results.push(await this.getGoogleMetrics(googleClient, campaignId));
      } catch (error) {
        console.error(`Error fetching Google metrics for ${campaignId}:`, error);
      }
    }

    // Meta Ads
    for (const campaignId of metaCampaigns) {
      try {
        results.push(await this.getMetaMetrics(metaClient, campaignId));
      } catch (error) {
        console.error(`Error fetching Meta metrics for ${campaignId}:`, error);
      }
    }

    return results.sort((a, b) => b.spend - a.spend);
  }
}

export default MetricsAggregator;
```

### 4.3 Rate Limit Handler

```typescript
// rate-limit-handler.ts
class RateLimitHandler {
  private googleQpsLimit = 10;  // Requisições por segundo
  private metaPointsLimit = 9000; // Pontos por hora
  private requestQueue: Array<() => Promise<any>> = [];
  private metaPointsUsed = 0;
  private metaPointsResetTime = Date.now() + 3600000; // 1 hora

  async executeGoogleRequest<T>(fn: () => Promise<T>): Promise<T> {
    // Implementar backoff exponencial
    let attempt = 0;
    const maxAttempts = 3;

    while (attempt < maxAttempts) {
      try {
        return await fn();
      } catch (error: any) {
        if (error.message?.includes('RESOURCE_TEMPORARILY_EXHAUSTED')) {
          const backoff = Math.pow(2, attempt) * 1000;
          console.log(`Rate limited, waiting ${backoff}ms...`);
          await new Promise(resolve => setTimeout(resolve, backoff));
          attempt++;
        } else {
          throw error;
        }
      }
    }

    throw new Error('Max retries exceeded for Google Ads API');
  }

  async executeMetaRequest<T>(
    fn: () => Promise<T>,
    pointsCost: number = 1
  ): Promise<T> {
    // Resetar contador se passou 1 hora
    if (Date.now() > this.metaPointsResetTime) {
      this.metaPointsUsed = 0;
      this.metaPointsResetTime = Date.now() + 3600000;
    }

    // Verificar se tem quota
    if (this.metaPointsUsed + pointsCost > this.metaPointsLimit) {
      const waitTime = this.metaPointsResetTime - Date.now();
      console.log(`Quota exceeded, waiting ${waitTime}ms...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
      this.metaPointsUsed = 0;
    }

    try {
      const result = await fn();
      this.metaPointsUsed += pointsCost;
      return result;
    } catch (error: any) {
      if (error.status === 429) {
        // HTTP 429 - Too Many Requests
        const waitTime = 60000; // Standard tier: 60 segundos
        console.log(`Rate limited, waiting ${waitTime}ms...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
        return this.executeMetaRequest(fn, pointsCost);
      }
      throw error;
    }
  }
}

export default RateLimitHandler;
```

---

## 5. INSTALAÇÃO E SETUP

### 5.1 Dependências Node.js

```bash
# Google Ads API (via REST)
npm install axios

# Meta Ads API
npm install facebook-nodejs-business-sdk

# Utilities
npm install dotenv
npm install -D typescript @types/node
```

### 5.2 Variáveis de Ambiente

```bash
# .env.example

# Google Ads
GOOGLE_DEVELOPER_ID=abc123...
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=xxxxx
GOOGLE_CUSTOMER_ID=1234567890
GOOGLE_REFRESH_TOKEN=xxxxx
GOOGLE_ACCESS_TOKEN=xxxxx (gerado dinamicamente)

# Meta Ads
META_APP_ID=1234567890
META_APP_SECRET=xxxxx
META_ACCESS_TOKEN=xxxxx
META_AD_ACCOUNT_ID=act_1234567890
```

---

## 6. DOCUMENTAÇÃO OFICIAL

### Google Ads API
- **Documentação Principal**: https://developers.google.com/google-ads/api/docs/start
- **Rate Limits**: https://developers.google.com/google-ads/api/docs/best-practices/quotas
- **Primeiros Passos**: https://developers.google.com/google-ads/api/docs/first-call/overview
- **GAQL Reference**: https://developers.google.com/google-ads/api/docs/query/overview

### Meta Marketing API
- **Documentação Principal**: https://developers.facebook.com/docs/marketing-api
- **Rate Limits**: https://developers.facebook.com/docs/marketing-api/overview/rate-limiting/
- **Getting Started**: https://developers.facebook.com/docs/marketing-api/getting-started
- **Business SDK Node.js**: https://github.com/facebook/facebook-nodejs-business-sdk
- **Changelog v25.0**: https://developers.facebook.com/docs/apis/changelog

---

## 7. CONCLUSÕES

### Recomendações por Caso de Uso

| Cenário | Recomendação |
|---------|--------------|
| **Gerenciar ambas** | Usar GoogleAdsClient + MetaAdsClient separados com AuthManager |
| **Consolidar relatórios** | MetricsAggregator com rate limiting centralizado |
| **Operações em massa** | Batch requests (Google: 10k ops, Meta: sem limite) |
| **Performance crítica** | Google: SearchStream, Meta: Batch + async=true |
| **Desenvolvimento rápido** | Meta SDK oficial (TypeScript ready) vs Google REST |

### Próximos Passos

1. **Setup**: Criar contas de desenvolvedore em ambas plataformas
2. **Autenticação**: Implementar AuthManager com tokens renováveis
3. **Clients**: Adaptar GoogleAdsClient e MetaAdsClient para seu negócio
4. **Monitoramento**: Implementar logging de rate limits e erros
5. **Testes**: Validar em Development tier antes de usar em produção

---

## 8. RESOURCES ADICIONAIS

### Tutoriais e Guias
- [Meta Lead Ads com Node.js](https://www.omi.me/blogs/api-guides/how-to-use-facebook-marketing-api-to-create-lead-ads-in-node-js)
- [GitHub SDK Meta](https://github.com/facebook/facebook-nodejs-business-sdk)
- [Meta Ads Machine com Claude Code](https://www.nocodesaas.io/p/how-i-built-an-automated-ad-machine)

### Comunidades
- [Google Ads API Forum](https://groups.google.com/g/adwords-api)
- [Meta Developers Community](https://developers.facebook.com/community)

---

**Documento gerado em**: 2025-03-26
**Versão API**: Google Ads v17+ / Meta v25.0
**Status**: Atualizado e verificado
