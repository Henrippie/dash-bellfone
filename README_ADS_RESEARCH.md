# Pesquisa: APIs de Anúncios Google Ads + Meta Ads (2024/2025)

## Visão Geral

Este diretório contém uma pesquisa completa e atualizada sobre as duas principais plataformas de anúncios digitais: **Google Ads API** e **Meta Marketing API**. Inclui documentação oficial, exemplos de código TypeScript, guias de setup e referências rápidas.

**Data**: 2025-03-26 (27/03/2026 - actualizado)
**Status**: Completo e pronto para implementação
**Versões**: Google Ads API v17+ / Meta Marketing API v25.0

---

## Arquivos Inclusos

### 1. **APIS_RESEARCH.md** (29 KB)
Pesquisa detalhada e completa com:
- Informações gerais de ambas as APIs
- Fluxos de autenticação OAuth2 passo-a-passo
- Endpoints principais documentados e exemplificados
- Exemplos de código TypeScript/JavaScript
- Rate limits e quotas explicadas
- Estrutura de dados retornadas (JSON)
- Comparação lado-a-lado das plataformas
- Boas práticas de segurança
- Recursos e documentação oficial

**Melhor para**: Entender completamente como cada API funciona, referência detalhada.

---

### 2. **ADS_API_EXAMPLES.ts** (23 KB)
Código TypeScript pronto para usar com:

#### GoogleAdsClient (6 métodos)
```typescript
- getCampaigns()              // Listar campanhas
- createCampaign()            // Criar nova campanha
- getCampaignMetrics()        // Obter métricas
- updateCampaignStatus()      // Pausar/ativar
- searchCampaigns()           // Buscar com filtro
- getAdGroups()               // Listar ad groups
- refreshAccessToken()        // Renovar token
```

#### MetaAdsClient (8 métodos)
```typescript
- getCampaigns()              // Listar campanhas
- createCampaign()            // Criar nova campanha
- getCampaignInsights()       // Obter insights/métricas
- updateCampaignStatus()      // Pausar/ativar
- getAdSets()                 // Listar ad sets
- updateCampaignBudget()      // Atualizar orçamento
- batchUpdateCampaigns()      // Operações em lote
- getAdAccounts()             // Listar contas
```

#### Utilitários
```typescript
- RateLimitHandler            // Gerenciar rate limits automáticos
- MetricsConsolidator         // Consolidar métricas de ambas
- UnifiedMetrics              // Interface de dados unificados
```

**Melhor para**: Implementação prática, copiar-e-colar code.

---

### 3. **ADS_API_SETUP_GUIDE.md** (12 KB)
Guia passo-a-passo de configuração:

1. **Google Ads API Setup**
   - Criar projeto Google Cloud Console
   - Habilitar API
   - Solicitar Developer Token (até 24h)
   - Configurar OAuth2
   - Obter credenciais

2. **Meta Ads API Setup**
   - Criar app Meta
   - Adicionar Marketing API
   - Gerar Access Token
   - Encontrar Ad Account ID

3. **Dependências**
   - npm install commands
   - tsconfig.json template
   - Estrutura de diretórios

4. **Testes**
   - Script de teste inicial
   - Validação de conexão
   - Troubleshooting

5. **Segurança**
   - Gerenciamento de tokens
   - .env template
   - Renovação automática
   - Rate limiting

**Melhor para**: Começar do zero, setup inicial do projeto.

---

### 4. **ADS_API_QUICK_REFERENCE.md** (14 KB)
Referência rápida com exemplos práticos:

- **Comparação lado-a-lado** de autenticação
- **Requisições cURL** de exemplo para cada operação
- **Batch operations** patterns
- **Pagination** patterns
- **Filtros e queries** (GAQL para Google, GraphQL/REST para Meta)
- **Cheat sheet** de endpoints principais
- **Estrutura de respostas** JSON
- **Tabela de decisão**: qual API usar quando

**Melhor para**: Referência rápida durante desenvolvimento, copy-paste de exemplos.

---

### 5. **ADS_RESEARCH_SUMMARY.txt** (12 KB)
Resumo executivo em texto puro:

- Status geral da pesquisa
- Resumo de cada seção
- Comparação tabular
- Setup rápido checklist
- Endpoints críticos
- Próximos passos
- Dicas importantes
- Contato e suporte

**Melhor para**: Visão geral rápida, imprimível.

---

### 6. **README_ADS_RESEARCH.md** (este arquivo)
Índice e guia de navegação.

---

## Como Usar Esta Pesquisa

### Cenário 1: "Preciso começar do zero"
1. Leia **ADS_API_SETUP_GUIDE.md** seções 1-5
2. Siga passo-a-passo para Google e Meta
3. Configure `.env` com credenciais
4. Adapte código de **ADS_API_EXAMPLES.ts**

### Cenário 2: "Preciso entender as APIs"
1. Leia **APIS_RESEARCH.md** completo
2. Use **ADS_API_QUICK_REFERENCE.md** para exemplos
3. Consulte documentação oficial nos links

### Cenário 3: "Preciso de código pronto"
1. Copie código de **ADS_API_EXAMPLES.ts**
2. Configure .env conforme **ADS_API_SETUP_GUIDE.md**
3. Adapte os métodos para seu caso de uso
4. Use **ADS_API_QUICK_REFERENCE.md** para queries

### Cenário 4: "Preciso de referência rápida"
1. Consulte **ADS_API_QUICK_REFERENCE.md**
2. Use **ADS_RESEARCH_SUMMARY.txt** para overview
3. Busque endpoint específico na seção "Cheat Sheet"

---

## Resumo Técnico

### Google Ads API

| Aspecto | Valor |
|---------|-------|
| **Versão** | v17+ |
| **Autenticação** | OAuth2 + Developer Token |
| **Base URL** | `https://googleads.googleapis.com/v17` |
| **Query Language** | GAQL (proprietária) |
| **SDK Node.js** | REST + axios (recomendado) |
| **Rate Limit** | QPS + Quota Diária |
| **Token Validade** | 1h (+ refresh_token indefinido) |
| **Batch Size** | 10.000 ops/requisição |

### Meta Ads API

| Aspecto | Valor |
|---------|-------|
| **Versão** | v25.0 |
| **Autenticação** | OAuth2 |
| **Base URL** | `https://graph.facebook.com/v25.0` |
| **Query Language** | GraphQL / REST |
| **SDK Node.js** | facebook-nodejs-business-sdk (oficial) |
| **Rate Limit** | Sistema de Pontos (Score-Based) |
| **Token Validade** | 60 dias |
| **Batch Size** | Sem limite (async=true) |

---

## Dependências npm

```bash
# Instalação recomendada
npm install axios
npm install facebook-nodejs-business-sdk
npm install dotenv
npm install -D typescript @types/node
```

---

## Configuração Rápida

### Variáveis de Ambiente (.env)

```bash
# Google Ads
GOOGLE_DEVELOPER_ID=xxxxx
GOOGLE_CLIENT_ID=xxxxx
GOOGLE_CLIENT_SECRET=xxxxx
GOOGLE_CUSTOMER_ID=1234567890
GOOGLE_REFRESH_TOKEN=xxxxx

# Meta Ads
META_APP_ID=123456789
META_APP_SECRET=xxxxx
META_ACCESS_TOKEN=xxxxx
META_AD_ACCOUNT_ID=act_1234567890
```

---

## Fluxo de Implementação Recomendado

```
1. SETUP
   ├─ Criar contas developer (Google + Meta)
   ├─ Obter credenciais
   └─ Configurar .env

2. INSTALAÇÃO
   ├─ npm install dependências
   ├─ Copiar código de ADS_API_EXAMPLES.ts
   └─ Adaptar GoogleAdsClient e MetaAdsClient

3. TESTES
   ├─ Testar autenticação
   ├─ Listar campanhas (ambas APIs)
   └─ Validar rate limiting

4. PRODUÇÃO
   ├─ Adicionar logging
   ├─ Implementar monitoramento
   ├─ Renovação automática de tokens
   └─ Testes automatizados
```

---

## Documentação Oficial

### Google Ads API
- [Documentação Principal](https://developers.google.com/google-ads/api/docs/start)
- [Rate Limits](https://developers.google.com/google-ads/api/docs/best-practices/quotas)
- [GAQL Reference](https://developers.google.com/google-ads/api/docs/query/overview)
- [API Forum](https://groups.google.com/g/adwords-api)

### Meta Marketing API
- [Documentação Principal](https://developers.facebook.com/docs/marketing-api)
- [Rate Limits](https://developers.facebook.com/docs/marketing-api/overview/rate-limiting/)
- [SDK GitHub](https://github.com/facebook/facebook-nodejs-business-sdk)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)

---

## Principais Endpoints

### Google Ads
```
POST /customers/{id}/googleAds:search        # Listar/buscar
POST /customers/{id}/campaigns:mutate        # Criar/atualizar/deletar
```

### Meta Ads
```
GET  /act_{id}/campaigns                     # Listar
POST /act_{id}/campaigns                     # Criar
GET  /{campaign_id}/insights                 # Métricas
POST /{campaign_id}                          # Atualizar
```

---

## Dicas Importantes

1. **Autenticação**
   - Google: Use `refresh_token` para renovação automática
   - Meta: Renovar token a cada 50 dias (validade 60 dias)

2. **Rate Limiting**
   - Google: Implementar exponential backoff para `RESOURCE_TEMPORARILY_EXHAUSTED`
   - Meta: Monitorar `X-Business-Use-Case` header, aguardar throttling

3. **Performance**
   - Use batch requests sempre que possível
   - Google: até 10.000 ops por requisição
   - Meta: sem limite com `async=true`

4. **Desenvolvimento**
   - Testar em tier de desenvolvimento antes de produção
   - Monitorar quotas de uso
   - Implementar alertas quando quota > 80%

5. **Segurança**
   - NUNCA fazer commit de `.env` ou credenciais
   - Usar variáveis de ambiente em produção
   - Armazenar tokens em banco de dados com criptografia

---

## Estrutura de Projeto Recomendada

```
projeto/
├── src/
│   ├── clients/
│   │   ├── google-ads.ts          # GoogleAdsClient
│   │   ├── meta-ads.ts            # MetaAdsClient
│   │   └── index.ts
│   ├── handlers/
│   │   └── rate-limit.ts          # RateLimitHandler
│   ├── consolidators/
│   │   └── metrics.ts             # MetricsConsolidator
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── tests/
│   ├── google-ads.test.ts
│   ├── meta-ads.test.ts
│   └── rate-limit.test.ts
├── .env                           # Credenciais (gitignored)
├── .env.example                   # Template
├── package.json
├── tsconfig.json
└── README.md
```

---

## Próximos Passos

1. **Leitura** (30 min)
   - [ ] APIS_RESEARCH.md (visão geral)
   - [ ] ADS_API_QUICK_REFERENCE.md (referência)

2. **Setup** (1-2 horas)
   - [ ] Seguir ADS_API_SETUP_GUIDE.md
   - [ ] Criar contas de desenvolvedor
   - [ ] Obter credenciais
   - [ ] Configurar .env

3. **Implementação** (2-3 horas)
   - [ ] Copiar código de ADS_API_EXAMPLES.ts
   - [ ] Adaptar para seu projeto
   - [ ] Testar conexões
   - [ ] Implementar rate limiting

4. **Produção** (TBD)
   - [ ] Adicionar logging e monitoramento
   - [ ] Testes automatizados
   - [ ] Renovação automática de tokens
   - [ ] Deploy com CI/CD

---

## Contato e Suporte

- **Google Ads API**: https://groups.google.com/g/adwords-api
- **Meta Developers**: https://developers.facebook.com/community
- **Stack Overflow**: Tags `google-ads-api`, `facebook-graph-api`

---

## Changelog

| Data | Versão | Alterações |
|------|--------|-----------|
| 2025-03-26 | 1.0 | Pesquisa completa e documentação criada |
| 2025-03-27 | 1.0.1 | Atualizações menores e validação |

---

## Licença

Este material é baseado em documentação oficial pública das APIs do Google e Meta. Consulte os termos de serviço de cada plataforma para mais informações.

---

**Documento Final**: 2025-03-27
**Status**: ✓ Pronto para Implementação
**Contato**: Refer to official documentation in provided links
