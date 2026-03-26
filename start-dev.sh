#!/bin/bash

echo "🚀 Iniciando Bellfone Dash Development Server"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📍 Serviços:"
echo "   Frontend:  http://localhost:3001"
echo "   Login:     http://localhost:3001/login"
echo "   Backend:   http://localhost:4000"
echo "   Health:    http://localhost:4000/health"
echo ""
echo "💾 Banco de Dados:"
echo "   PostgreSQL: localhost:5433 (Docker)"
echo "   Redis:      localhost:6379 (Docker)"
echo ""
echo "Press Ctrl+C para parar todos os serviços"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Verificar se docker-compose está rodando
if ! docker-compose ps | grep -q "bellfone-postgres"; then
  echo "⚠️  Docker containers não estão rodando!"
  echo "Iniciando docker-compose..."
  docker-compose up -d
  sleep 3
  echo "✅ Docker containers iniciados"
  echo ""
fi

# Iniciar ambos os serviços
echo "Iniciando frontend (porta 3001) e backend (porta 4000)..."
npm-run-all2 --parallel dev backend:dev
