# Quick Reference: Google Ads vs Meta Ads API

Comparação rápida, exemplos de requisições e padrões de uso.

---

## COMPARAÇÃO LADO A LADO

### Autenticação

#### Google Ads
```
Tipo: OAuth2 + Developer Token
Token: Access Token (renovável com Refresh Token)
Validade: 1 hora (renova com refresh_token)
Escopo: https://www.googleapis.com/auth/adwords
```

**Obter Token**:
```bash
curl -X POST https://oauth2.googleapis.com/token \
  -d "client_id=YOUR_ID" \
  -d "client_secret=YOUR_SECRET" \
  -d "code=AUTH_CODE" \
  -d "grant_type=authorization_code" \
  -d "redirect_uri=YOUR_URI"
```

**Renovar Token**:
```bash
curl -X POST https://oauth2.googleapis.com/token \
  -d "client_id=YOUR_ID" \
  -d "client_secret=YOUR_SECRET" \
  -d "refresh_token=REFRESH_TOKEN" \
  -d "grant_type=refresh_token"
```

#### Meta Ads
```
Tipo: OAuth2
Token: Access Token (válido 60 dias)
Validade: 60 dias
Escopos: ads_read, ads_management, business_management
```

**Obter Token**:
```bash
curl -X POST https://graph.facebook.com/v25.0/oauth/access_token \
  -d "client_id=YOUR_APP_ID" \
  -d "client_secret=YOUR_APP_SECRET" \
  -d "code=AUTH_CODE" \
  -d "redirect_uri=YOUR_URI"
```

**Trocar por Long-Lived Token** (validade 60 dias):
```bash
curl -X GET https://graph.facebook.com/oauth/access_token \
  -d "grant_type=fb_exchange_token" \
  -d "client_id=YOUR_APP_ID" \
  -d "client_secret=YOUR_APP_SECRET" \
  -d "fb_exchange_token=SHORT_LIVED_TOKEN"
```

---

## REQUISIÇÕES COMUNS

### 1. LISTAR CAMPANHAS

#### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/googleAds:search \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "SELECT campaign.id, campaign.name, campaign.status FROM campaign WHERE campaign.status != REMOVED LIMIT 10"
  }'
```

**Resposta**:
```json
{
  "results": [
    {
      "campaign": {
        "resourceName": "customers/1234567890/campaigns/87654321",
        "id": "87654321",
        "name": "Summer Campaign",
        "status": "ENABLED"
      }
    }
  ]
}
```

#### Meta Ads
```bash
curl -X GET https://graph.facebook.com/v25.0/act_1234567890/campaigns \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "fields=id,name,status,objective,daily_budget"
```

**Resposta**:
```json
{
  "data": [
    {
      "id": "120839123456789",
      "name": "Summer Campaign",
      "status": "ACTIVE",
      "objective": "CONVERSIONS",
      "daily_budget": 50000
    }
  ]
}
```

---

### 2. CRIAR CAMPANHA

#### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/campaigns:mutate \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "operations": [
      {
        "create": {
          "name": "New Campaign",
          "status": "PAUSED",
          "budget_amount_micros": 50000000,
          "advertising_channel_type": "SEARCH"
        }
      }
    ]
  }'
```

**Status**: `ENABLED`, `PAUSED`, `REMOVED`

#### Meta Ads
```bash
curl -X POST https://graph.facebook.com/v25.0/act_1234567890/campaigns \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "name=New+Campaign" \
  -d "objective=CONVERSIONS" \
  -d "status=PAUSED" \
  -d "special_ad_categories=EMPLOYMENT"
```

**Objective**: `CONVERSIONS`, `REACH`, `IMPRESSIONS`, `LINK_CLICKS`, `APP_INSTALLS`, etc.

**Status**: `ACTIVE`, `PAUSED`, `DELETED`, `ARCHIVED`

---

### 3. OBTER MÉTRICAS (INSIGHTS)

#### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/googleAds:search \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "query": "SELECT campaign.id, metrics.impressions, metrics.clicks, metrics.conversions, metrics.cost_micros FROM campaign WHERE campaign.id = 87654321 AND segments.date DURING LAST_7_DAYS"
  }'
```

**Métricas Disponíveis**:
- `metrics.impressions` - Impressões
- `metrics.clicks` - Cliques
- `metrics.conversions` - Conversões
- `metrics.cost_micros` - Custo (em micros)
- `metrics.average_cpc` - CPC médio
- `metrics.average_cpm` - CPM médio
- `metrics.conversion_rate` - Taxa de conversão

#### Meta Ads
```bash
curl -X GET "https://graph.facebook.com/v25.0/120839123456789/insights" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "fields=spend,impressions,clicks,conversions,cpc,cpm,ctr" \
  -d "time_range={\"since\":\"2025-03-01\",\"until\":\"2025-03-26\"}"
```

**Métricas Disponíveis**:
- `spend` - Gasto
- `impressions` - Impressões
- `clicks` - Cliques
- `conversions` - Conversões
- `cpc` - Custo por clique
- `cpm` - Custo por mil impressões
- `ctr` - Taxa de cliques

---

### 4. ATUALIZAR CAMPANHA

#### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/campaigns:mutate \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "operations": [
      {
        "update": {
          "resource_name": "customers/1234567890/campaigns/87654321",
          "status": "ENABLED"
        },
        "update_mask": {
          "paths": ["status"]
        }
      }
    ]
  }'
```

#### Meta Ads
```bash
curl -X POST https://graph.facebook.com/v25.0/120839123456789 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "status=ACTIVE"
```

Ou para múltiplos campos:
```bash
curl -X POST https://graph.facebook.com/v25.0/120839123456789 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "daily_budget=50000" \
  -d "status=ACTIVE"
```

---

### 5. DELETAR CAMPANHA

#### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/campaigns:mutate \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "operations": [
      {
        "remove": "customers/1234567890/campaigns/87654321"
      }
    ]
  }'
```

#### Meta Ads
```bash
curl -X DELETE https://graph.facebook.com/v25.0/120839123456789 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## BATCH OPERATIONS

### Google Ads - Batch Mutate

Até 10.000 operações por requisição:

```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/campaigns:mutate \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "developer-token: YOUR_DEV_TOKEN" \
  -H "login-customer-id: 1234567890" \
  -H "Content-Type: application/json" \
  -d '{
    "operations": [
      {"update": {...}},
      {"update": {...}},
      {"update": {...}}
    ]
  }'
```

### Meta Ads - Batch Request

```bash
curl -X POST https://graph.facebook.com/v25.0 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "batch=[{\"method\":\"POST\",\"relative_url\":\"act_123/campaigns\",\"body\":\"...\"}]" \
  -d "include_headers=false"
```

Ou com SDK (async):

```bash
curl -X POST https://graph.facebook.com/v25.0/act_1234567890/campaigns?async=true \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d "name=Campaign1" \
  -d "objective=CONVERSIONS"
```

---

## RATE LIMITS

### Google Ads Rate Limits

| Métrica | Limite |
|---------|--------|
| QPS (Queries Per Second) | ~10-100 QPS (varia por tier) |
| Daily Operations | Ilimitado (Standard tier) |
| Mutate Batch Size | Máximo 10.000 ops por requisição |
| Erro | `RESOURCE_TEMPORARILY_EXHAUSTED` |

**Headers de Resposta**:
```
HTTP/1.1 429 Too Many Requests
Retry-After: 30
```

**Retry Strategy**:
```typescript
// Exponential backoff
const backoff = Math.pow(2, attemptNumber) * 1000; // 1s, 2s, 4s, 8s...
await delay(backoff);
```

### Meta Ads Rate Limits

| Tier | Pontos/Hora | Equivalente |
|------|-------------|------------|
| Development | 200 | ~3-4 requisições |
| Standard | 9.000 | ~3.000 requisições |

**Custo por Operação**:
- GET: 1 ponto
- POST: 3 pontos
- DELETE: 1 ponto
- Custom Audience: +40 pontos/hora por audience ativa

**Erro**:
```
HTTP/1.1 429 Too Many Requests
X-Business-Use-Case: 50% (utilização)
X-Ad-Account-Usage: 60s (tempo até recuperação)
```

---

## ESTRUTURA DE RESPOSTAS

### Google Ads - Campaign Object

```json
{
  "campaign": {
    "resourceName": "customers/1234567890/campaigns/87654321",
    "id": "87654321",
    "name": "Summer Sale",
    "status": "ENABLED",
    "servingStatus": "SERVING",
    "advertisingChannelType": "SEARCH",
    "advertisingChannelSubType": "SEARCH_STANDARD",
    "budgetAmount_micros": "50000000",
    "startDate": "2025-01-01",
    "endDate": "2025-06-30",
    "creationTime": "1646054400",
    "lastModifiedTime": "1646054400"
  },
  "metrics": {
    "impressions": "1500000",
    "clicks": "45000",
    "conversions": "1200",
    "costMicros": "450000000",
    "conversionValue": "120000000"
  }
}
```

### Meta Ads - Campaign Object

```json
{
  "id": "120839123456789",
  "name": "Summer Sale",
  "status": "ACTIVE",
  "objective": "CONVERSIONS",
  "spec": "...",
  "account_id": "1234567890",
  "adlabels": [],
  "budget_rebalance_flag": false,
  "budget_remaining": "50000000",
  "can_create_brand_lift_study": true,
  "can_use_spend_cap": true,
  "configured_status": "CONFIGURED",
  "created_time": "2025-01-15T10:00:00+0000",
  "daily_budget": "50000",
  "effective_status": "ACTIVE",
  "issues_info": [],
  "lifetime_budget": null,
  "pacing_type": [],
  "reason_to_pause": null,
  "recommended_budget": null,
  "special_ad_categories": [],
  "spend_cap": null,
  "updated_time": "2025-03-26T15:30:00+0000"
}
```

---

## PAGINAÇÃO

### Google Ads
```bash
curl -X POST https://googleads.googleapis.com/v17/customers/1234567890/googleAds:search \
  -d '{
    "query": "SELECT campaign.id FROM campaign LIMIT 100",
    "pageSize": 10,
    "pageToken": "next_page_token_here"
  }'
```

**Resposta**:
```json
{
  "results": [...],
  "nextPageToken": "next_token_123",
  "totalResultsCount": "1000"
}
```

### Meta Ads
```bash
curl -X GET https://graph.facebook.com/v25.0/act_1234567890/campaigns \
  -d "after=cursor_token_here" \
  -d "limit=10"
```

**Resposta**:
```json
{
  "data": [...],
  "paging": {
    "before": "before_cursor_token",
    "after": "after_cursor_token"
  }
}
```

---

## FILTROS E QUERIES

### Google Ads (GAQL)

```gaql
-- Campanhas ativas com impressões
SELECT campaign.id, campaign.name, metrics.impressions
FROM campaign
WHERE campaign.status = ENABLED
  AND metrics.impressions > 1000
  AND segments.date DURING LAST_30_DAYS
ORDER BY metrics.impressions DESC
LIMIT 50
```

**Operadores**:
- `=`, `!=`, `<`, `>`, `<=`, `>=`
- `LIKE`, `CONTAINS`, `STARTS_WITH`
- `DURING` (date ranges)
- `IN`, `NOT_IN`

### Meta Ads (Query Parameters)

```bash
# Filtrar por status e objective
curl -X GET https://graph.facebook.com/v25.0/act_1234567890/campaigns \
  -d "filtering=[{\"field\":\"status\",\"operator\":\"EQUAL\",\"value\":\"ACTIVE\"}]" \
  -d "fields=id,name,status,objective" \
  -d "limit=50"

# Ou usar 'after' para paginação baseada em cursor
curl -X GET https://graph.facebook.com/v25.0/act_1234567890/campaigns \
  -d "after=cursor_token" \
  -d "limit=50"
```

---

## CHEAT SHEET - ENDPOINTS PRINCIPAIS

| Operação | Google Ads | Meta Ads |
|----------|-----------|----------|
| **Listar campanhas** | `POST /googleAds:search` | `GET /{account}/campaigns` |
| **Criar campanha** | `POST /campaigns:mutate` | `POST /{account}/campaigns` |
| **Atualizar campanha** | `POST /campaigns:mutate` | `POST /{id}` |
| **Deletar campanha** | `POST /campaigns:mutate` | `DELETE /{id}` |
| **Obter métricas** | `POST /googleAds:search` | `GET /{id}/insights` |
| **Listar ad groups** | `POST /googleAds:search` | `GET /{id}/adsets` |
| **Listar anúncios** | `POST /googleAds:search` | `GET /{id}/ads` |

---

## DECISÃO: QUAL USAR QUANDO?

### Use Google Ads API quando:
- ✓ Gerenciar campanhas Google Search/Display
- ✓ Precisa de métricas detalhadas por dia/período
- ✓ Operações em massa (até 10.000 por requisição)
- ✓ GAQL queries complexas
- ✓ Integração com BigQuery para análise

### Use Meta Ads API quando:
- ✓ Gerenciar anúncios Facebook/Instagram/Messenger
- ✓ Precisa de SDK oficial + documentação completa
- ✓ Targetagem avançada (audiences, lookalikes)
- ✓ Lead Ads, Dynamic Ads, Collection Ads
- ✓ Integração com Business Manager

### Use AMBAS quando:
- ✓ Dashboard multi-plataforma
- ✓ Consolidar relatórios de ambas
- ✓ Comparar performance Google vs Meta
- ✓ ROI centralizado entre canais

---

## EXEMPLO FINAL: FETCH DE MÉTRICAS CONSOLIDADAS

```typescript
async function getConsolidatedMetrics(
  googleClient: GoogleAdsClient,
  metaClient: MetaAdsClient,
  googleCampaignId: string,
  metaCampaignId: string
): Promise<{
  google: any;
  meta: any;
  combined: {
    totalSpend: number;
    totalImpressions: number;
    totalClicks: number;
    avgCPC: number;
  };
}> {
  // Google Ads
  const googleMetrics = await googleClient.getCampaignMetrics(googleCampaignId);

  // Meta Ads
  const metaMetrics = await metaClient.getCampaignInsights(metaCampaignId);

  // Consolidar
  const totalSpend = (googleMetrics.spend || 0) + (metaMetrics.spend || 0);
  const totalImpressions = (googleMetrics.impressions || 0) + (metaMetrics.impressions || 0);
  const totalClicks = (googleMetrics.clicks || 0) + (metaMetrics.clicks || 0);
  const avgCPC = totalClicks > 0 ? totalSpend / totalClicks : 0;

  return {
    google: googleMetrics,
    meta: metaMetrics,
    combined: {
      totalSpend,
      totalImpressions,
      totalClicks,
      avgCPC
    }
  };
}
```

---

**Last Updated**: 2025-03-26
**API Versions**: Google v17, Meta v25.0
