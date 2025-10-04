#!/bin/bash

echo "🚀 Preparando puertos para desarrollo..."
echo ""

# Función para matar procesos en un puerto
kill_port() {
    local port=$1
    echo "🔍 Verificando puerto $port..."
    
    # Encontrar PIDs que usan el puerto
    local pids=$(lsof -ti:$port 2>/dev/null)
    
    if [ -n "$pids" ]; then
        echo "🔪 Matando procesos en puerto $port: $pids"
        echo "$pids" | xargs kill -9 2>/dev/null
        echo "✅ Procesos terminados en puerto $port"
    else
        echo "✅ Puerto $port está libre"
    fi
    echo ""
}

# Matar procesos en puertos 3000 y 4000
kill_port 3000
kill_port 4000

echo "✨ Puertos listos para desarrollo!"
echo ""
